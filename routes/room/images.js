const express = require("express");
const roomImageController = require("../../controllers/room/images");
const authMiddleware = require("../../middlewares/authMiddleware");
const { filesUpload } = require("../../middlewares/multerMiddleware");

const router = express.Router();

router.get("/", roomImageController.getAllRoomImages);

router.get("/room/:room_id", roomImageController.getImagesByRoomId);

router.post(
  "/",
  authMiddleware(["admin"]),
  filesUpload.single("room_image"),
  roomImageController.createRoomImage
);

router.put(
  "/:id",
  authMiddleware(["admin"]),
  filesUpload.single("room_image"),
  roomImageController.updateRoomImage
);

router.delete(
  "/:id",
  authMiddleware(["admin"]),
  roomImageController.deleteRoomImage
);

module.exports = router;
