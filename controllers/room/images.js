const { RoomImage, Room } = require("../../models");
const fs = require("fs");

exports.getAllRoomImages = async (req, res, next) => {
  try {
    const roomImages = await RoomImage.findAll({ include: Room });
    res.status(200).json(roomImages);
  } catch (error) {
    next({ userError: "Error fetching room images", error });
  }
};

exports.getImagesByRoomId = async (req, res, next) => {
  try {
    const roomImages = await RoomImage.findAll({
      where: { room_id: req.params.room_id },
      include: Room,
    });
    if (!roomImages || roomImages.length === 0) {
      return res
        .status(404)
        .json({ message: "No images found for this room." });
    }
    res.status(200).json(roomImages);
  } catch (error) {
    next({ userError: "Error fetching the room images", error });
  }
};

exports.createRoomImage = async (req, res, next) => {
  const { room_id } = req.body;
  try {
    if (!req.file) {
      return res.status(401).json({ message: "Please upload an image" });
    }

    const room = await Room.findByPk(room_id);
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    const newRoomImage = await RoomImage.create({
      room_id,
      image_url: req.file.path,
    });
    res.status(201).json(newRoomImage);
  } catch (error) {
    next({ userError: "Error creating room image", error });
  }
};

exports.updateRoomImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(401).json({ message: "Please upload an image" });
    }

    const roomImage = await RoomImage.findByPk(req.params.id);

    if (!roomImage) {
      return res.status(404).json({ message: "Room Image not found" });
    }

    fs.unlinkSync(roomImage.image_url);

    roomImage.image_url = req.file?.path;
    await roomImage.save();
    res.status(200).json(roomImage);
  } catch (error) {
    next({ userError: "Error updating room image", error });
  }
};

exports.deleteRoomImage = async (req, res, next) => {
  try {
    const roomImage = await RoomImage.findByPk(req.params.id);
    if (!roomImage) {
      return res.status(404).json({ message: "Room Image not found" });
    }

    fs.unlinkSync(roomImage.image_url);

    await roomImage.destroy();
    res.status(200).json({ message: "Room Image deleted successfully." });
  } catch (error) {
    next({ userError: "Error deleting room image", error });
  }
};
