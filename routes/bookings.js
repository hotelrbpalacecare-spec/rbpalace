const express = require("express");
const bookingController = require("../controllers/bookings");
const authMiddleware = require("../middlewares/authMiddleware");
const { cancelBooking } = require("../controllers/transactions");

const router = express.Router();

// router.post(
//   "/",
//   authMiddleware(["user", "admin"]),
//   bookingController.createBooking
// );

// router.post(
//   "/payment-verification",
//   authMiddleware(["user", "admin"]),
//   bookingController.confirmOnlinePayment
// );

router.get(
  "/",
  authMiddleware(["user", "admin"]),
  bookingController.getAllBookings
);

router.delete("/:bookingId", authMiddleware(["user", "admin"]), cancelBooking);

router.get(
  "/:bookingId",
  authMiddleware(["user", "admin"]),
  bookingController.getBookingById
);

router.put(
  "/:bookingId",
  authMiddleware(["user", "admin"]),
  bookingController.updateBooking
);

router.delete(
  "/:bookingId",
  authMiddleware(["user", "admin"]),
  bookingController.deleteBooking
);

module.exports = router;
