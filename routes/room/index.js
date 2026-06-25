const express = require("express");
const roomController = require("../../controllers/room");
const authMiddleware = require("../../middlewares/authMiddleware");
const { filesUpload } = require("../../middlewares/multerMiddleware");

const router = express.Router();

router.get("/", roomController.getAllRooms);
router.get("/admin", authMiddleware(["admin"]), roomController.getAllRooms);

router.get("/:id", roomController.getRoomById);

router.get("/slug/:slug", roomController.getRoomBySlug);

router.post(
  "/",
  authMiddleware(["admin"]),
  filesUpload.array("room_images"),
  roomController.createRoom
);

router.put("/:id", authMiddleware(["admin"]), roomController.updateRoom);

router.delete("/:id", authMiddleware(["admin"]), roomController.deleteRoom);

module.exports = router;
