const { Booking, Room, User } = require("../models");

exports.getAllBookings = async (req, res, next) => {
  try {
    let bookings;

    if (req?.user?.role === "admin") {
      bookings = await Booking.findAll({
        include: [
          { model: Room },
          { model: User, attributes: ["name", "email", "contact"] },
        ],
      });
    } else {
      bookings = await Booking.findAll({
        where: { user_id: req.user.id },
        include: [{ model: Room }],
      });
    }

    res.status(200).json({ bookings });
  } catch (error) {
    res.status(500);
    next({ userError: "Error fetching bookings", error });
  }
};

exports.getBookingById = async (req, res, next) => {
  const { bookingId } = req.params;

  try {
    const booking = await Booking.findByPk(bookingId);

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    if (res.user.role === "user" && booking.user_id !== res.user.id) {
      return res
        .status(403)
        .json({ error: "Not authorized to view this booking" });
    }

    res.status(200).json({ booking });
  } catch (error) {
    console.log(error);
    next({ userError: "Error fetching booking", error });
  }
};

exports.updateBooking = async (req, res, next) => {
  const { bookingId } = req.params;

  try {
    const booking = await Booking.findByPk(bookingId);

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    if (res.user.role === "user" && booking.user_id !== res.user.id) {
      return res
        .status(403)
        .json({ error: "Not authorized to update this booking" });
    }

    const updatedBooking = await booking.update(req.body);

    res.status(200).json({ message: "Booking updated", updatedBooking });
  } catch (error) {
    next({ userError: "Error updating booking", error });
  }
};

exports.deleteBooking = async (req, res, next) => {
  const { bookingId } = req.params;

  try {
    const booking = await Booking.findByPk(bookingId);

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    if (res.user.role === "user" && booking.user_id !== res.user.id) {
      return res
        .status(403)
        .json({ error: "Not authorized to delete this booking" });
    }

    await booking.destroy();
    res.status(200).json({ message: "Booking deleted" });
  } catch (error) {
    next({ userError: "Error deleting booking", error });
  }
};
