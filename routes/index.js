const express = require("express");

const bookings = require("./bookings");
const transactions = require("./transactions");
const users = require("./users");
const careers = require("./careers");
const room = require("./room");
const roomImages = require("./room/images");
const roomAmenities = require("./room/amenities");
const roomCategories = require("./room/categories");
const sendEmail = require("../utils/sendEmail");

const router = express.Router();

router.get("/", (req, res, next) => res.send("Backend is Live."));

router.post("/contact", async (req, res, next) => {
  try {
    await sendEmail({
      email: "hotelrbpalace@gmail.com",
      subject: req.body.subject,
      message: req.body.message,
    });

    res.status(200).json({ message: "Contact Form Submitted Successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to send mail" });
  }
});

router.use("/users", users);

router.use("/careers", careers);

router.use("/bookings", bookings);

router.use("/transactions", transactions);

router.use("/rooms", room);
router.use("/room-images", roomImages);
router.use("/room-amenities", roomAmenities);
router.use("/room-categories", roomCategories);

module.exports = router;
