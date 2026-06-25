const express = require("express");
const roomAmenityController = require("../../controllers/room/amenities");
const authMiddleware = require("../../middlewares/authMiddleware");

const router = express.Router();

router.get("/", roomAmenityController.getAllRoomAmenities);

router.get("/room/:room_id", roomAmenityController.getAmenitiesByRoomId);

router.post(
  "/",
  authMiddleware(["admin"]),
  roomAmenityController.createRoomAmenity
);

router.put(
  "/:id",
  authMiddleware(["admin"]),
  roomAmenityController.updateRoomAmenity
);

router.delete(
  "/:id",
  authMiddleware(["admin"]),
  roomAmenityController.deleteRoomAmenity
);

module.exports = router;
