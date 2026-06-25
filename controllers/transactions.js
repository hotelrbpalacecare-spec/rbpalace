const { Transaction, Booking, Room } = require("../models");
const razorpayInstance = require("../utils/razorpayConfig");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");
const getConfirmationMailTemp = require("../utils/getConfirmationMailTemp");

exports.createTransaction = async (req, res, next) => {
  try {
    const {
      roomId,
      category,
      check_in,
      guests,
      rooms,
      check_out,
      payment_gateway = "razorpay",
    } = req.body;

    if (!roomId || !category) {
      return res
        .status(400)
        .json({ error: "Room ID and Room type are required" });
    }

    const room = await Room.findByPk(roomId);
    if (!room) {
      return res.status(404).json({ error: "Room not found" });
    }

    let subTotal;
    let nigths = calculateNights(check_in, check_out);
    if (room.type == "room") {
      switch (category) {
        case "cp_price":
          subTotal = room.cp_price;
          break;
        case "cp_single_price":
          subTotal = room.cp_single_price;
          break;
        case "cp_double_price":
          subTotal = room.cp_double_price;
          break;
        case "map_single_price":
          subTotal = room.map_single_price;
          break;
        case "map_double_price":
          subTotal = room.map_double_price;
          break;
        default:
          return res.status(400).json({ error: "Invalid price type" });
      }

      subTotal *= nigths * Math.max(rooms, Math.ceil(guests / 2));
    } else if (room.type == "eventSpace") {
      subTotal = nigths * room.cp_price;
    }

    if (!subTotal) {
      return res
        .status(400)
        .json({ error: "Price not available for the selected type" });
    }

    let totalTax = subTotal * 0.12;
    let totalAmount = subTotal + totalTax;

    if (payment_gateway === "razorpay") {
      const transaction = await Transaction.create({
        booking_id: null,
        payment_gateway,
        payment_status: "pending",
        amount: totalAmount,
      });

      const options = {
        amount: Math.round(totalAmount * 100),
        currency: "INR",
        receipt: `txn_${transaction.id}`,
        payment_capture: 1,
      };

      const order = await razorpayInstance.orders.create(options);

      transaction.transaction_id = order.id;
      await transaction.save();

      return res.status(200).json({
        message: "Payment required",
        orderId: order.id,
        transactionId: transaction.id,
        subTotal,
        totalTax,
        totalAmount,
        rooms,
        guests,
        amount: options.amount,
        currency: options.currency,
      });
    } else {
      return res.status(400).json({ error: "Invalid payment gateway" });
    }
  } catch (error) {
    res.status(500);
    next({ userError: "Error creating transaction", error });
  }
};

exports.confirmOnlinePayment = async (req, res, next) => {
  const {
    transaction_id,
    payment_id,
    signature,
    bookingDetails,
    payment_gateway = "razorpay",
  } = req.body;

  try {
    const transaction = await Transaction.findByPk(transaction_id);

    if (!transaction || transaction.payment_status !== "pending") {
      return res
        .status(404)
        .json({ error: "Transaction not found or invalid" });
    }

    if (payment_gateway === "razorpay") {
      const shasum = crypto.createHmac(
        "sha256",
        process.env.RAZORPAY_KEY_SECRET
      );
      shasum.update(`${transaction.transaction_id}|${payment_id}`);
      const digest = shasum.digest("hex");

      if (digest !== signature) {
        return res.status(400).json({ error: "Invalid signature" });
      }

      transaction.payment_id = payment_id;
      transaction.payment_status = "completed";
      await transaction.save();

      const booking = await Booking.create({
        ...bookingDetails,
        user_id: req.user.id,
        paymentMethod: "online",
      });

      transaction.booking_id = booking.id;
      await transaction.save();

      const roomDetails = await Room.findByPk(bookingDetails.room_id);

      await sendEmail({
        email: req.user.email,
        subject: "R.B Hotel Room Booking Confirmation",
        message: getConfirmationMailTemp(booking, roomDetails, req.user.name),
        isHtml: true,
      });

      await sendEmail({
        email: process.env.ADMIN_EMAIL,
        subject: "New Room Booking from " + req.user.email,
        message: getConfirmationMailTemp(
          booking,
          roomDetails,
          req.user.name,
          false,
          true
        ),
        isHtml: true,
      });

      res
        .status(201)
        .json({ message: "Payment successful, booking created", booking });
    } else {
      return res.status(400).json({ error: "Invalid payment gateway" });
    }
  } catch (error) {
    console.log(error);
    res.status(500);
    next({ userError: "Error confirming payment", error });
  }
};

exports.handleTransactionFailure = async (req, res, next) => {
  const { transaction_id } = req.params;

  try {
    const transaction = await Transaction.findByPk(transaction_id);

    if (!transaction) {
      return res.status(404).json({ error: "Transaction not found" });
    }

    transaction.payment_status = "failed";
    await transaction.save();

    res
      .status(200)
      .json({ message: "Transaction marked as failed", transaction });
  } catch (error) {
    res.status(500);
    next({ userError: "Error handling transaction failure", error });
  }
};

exports.cancelBooking = async (req, res, next) => {
  const { bookingId } = req.params;

  try {
    const booking = await Booking.findByPk(bookingId);

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    if (req.user.role !== "admin" && booking.user_id !== req.user.id) {
      return res
        .status(403)
        .json({ error: "You are not authorized to cancel this booking" });
    }

    const refundAmount = calculateRefundAmount(
      booking.check_in,
      booking.check_out,
      booking.totalAmount
    );
    console.log(refundAmount);

    if (refundAmount === 0) {
      booking.status = "cancelled";
      await booking.save();
      return res.status(200).json({
        message: "Booking cancelled with No Refund",
        booking,
        refundAmount,
      });
    }

    const transaction = await Transaction.findOne({
      where: { booking_id: booking.id, payment_status: "completed" },
    });

    if (!transaction) {
      return res.status(404).json({ error: "Transaction not found" });
    }

    const refund = await razorpayInstance.payments.refund(
      transaction.payment_id,
      {
        amount: refundAmount * 100,
      }
    );

    booking.status = "cancelled";
    await booking.save();

    transaction.payment_status = "refunded";
    transaction.refund_amount = refundAmount;
    await transaction.save();

    const roomDetails = await Room.findByPk(booking.room_id);

    await sendEmail({
      email: req.user.email,
      subject: "Booking Cancellation Confirmation",
      message: getConfirmationMailTemp(
        booking,
        roomDetails,
        req.user.name,
        refundAmount,
        true
      ),
      isHtml: true,
    });

    res.status(200).json({
      message: "Booking cancelled and refund processed",
      booking,
      transaction,
      refundAmount,
    });
  } catch (error) {
    console.log(error);
    // res.status(500).json({ error: "There is some error" });
    res.status(500);
    next({ userError: "Error cancelling booking", error });
  }
};

const calculateRefundAmount = (check_in, check_out, totalAmount) => {
  const currentDate = new Date();
  const checkInDate = new Date(check_in);

  if (currentDate >= checkInDate) {
    return 0;
  }

  const daysUntilCheckIn = Math.ceil(
    (checkInDate - currentDate) / (1000 * 60 * 60 * 24)
  );

  if (daysUntilCheckIn > 0) {
    return totalAmount;
  } else {
    return 0;
  }
};

exports.getAllTransactions = async (req, res, next) => {
  try {
    let transactions;

    if (req.user.role === "admin") {
      transactions = await Transaction.findAll();
    } else {
      transactions = await Transaction.findAll({
        include: {
          model: Booking,
          where: { user_id: req.user.id },
        },
      });
    }

    res.status(200).json({ transactions });
  } catch (error) {
    next({ userError: "Error fetching transactions", error });
  }
};

exports.getTransactionById = async (req, res, next) => {
  const { transactionId } = req.params;

  try {
    const transaction = await Transaction.findByPk(transactionId, {
      include: { model: Booking, as: "booking" },
    });

    if (!transaction) {
      return res.status(404).json({ error: "Transaction not found" });
    }

    if (
      req.user.role === "user" &&
      transaction.booking.user_id !== req.user.id
    ) {
      return res
        .status(403)
        .json({ error: "Not authorized to view this transaction" });
    }

    res.status(200).json({ transaction });
  } catch (error) {
    next({ userError: "Error fetching transaction", error });
  }
};

const calculateNights = (check_in, check_out) => {
  const checkInDate = new Date(check_in);
  const checkOutDate = new Date(check_out);

  if (isNaN(checkInDate) || isNaN(checkOutDate)) {
    throw new Error("Invalid check-in or check-out date");
  }

  const timeDifference = checkOutDate - checkInDate;
  const nights = timeDifference / (1000 * 60 * 60 * 24);

  if (nights <= 0) {
    throw new Error("Check-out date must be after check-in date");
  }

  return nights;
};
