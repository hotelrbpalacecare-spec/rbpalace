const express = require("express");
const roomCategoryController = require("../../controllers/room/categories");
const authMiddleware = require("../../middlewares/authMiddleware");

const router = express.Router();

router.get("/", roomCategoryController.getAllRoomCategories);

router.get("/:id", roomCategoryController.getRoomCategoryById);

router.post(
  "/",
  authMiddleware(["admin"]),
  roomCategoryController.createRoomCategory
);

router.put(
  "/:id",
  authMiddleware(["admin"]),
  roomCategoryController.updateRoomCategory
);

router.delete(
  "/:id",
  authMiddleware(["admin"]),
  roomCategoryController.deleteRoomCategory
);

module.exports = router;
