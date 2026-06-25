const { RoomCategory } = require("../../models");

exports.getAllRoomCategories = async (req, res) => {
  try {
    const roomCategories = await RoomCategory.findAll();
    res.status(200).json(roomCategories);
  } catch (error) {
    next({ userError: "Error fetching room categories", error });
  }
};

exports.getRoomCategoryById = async (req, res) => {
  try {
    const roomCategory = await RoomCategory.findByPk(req.params.id);
    if (!roomCategory) {
      return res.status(404).json({ message: "Room Category not found" });
    }
    res.status(200).json(roomCategory);
  } catch (error) {
    next({ userError: "Error fetching the room category", error });
  }
};

exports.createRoomCategory = async (req, res) => {
  const { name } = req.body;
  try {
    const newRoomCategory = await RoomCategory.create({ name });
    res.status(201).json(newRoomCategory);
  } catch (error) {
    next({ userError: "Error creating room category", error });
  }
};

exports.updateRoomCategory = async (req, res) => {
  const { name } = req.body;
  try {
    const roomCategory = await RoomCategory.findByPk(req.params.id);
    if (!roomCategory) {
      return res.status(404).json({ message: "Room Category not found" });
    }

    roomCategory.name = name;
    await roomCategory.save();
    res.status(200).json(roomCategory);
  } catch (error) {
    next({ userError: "Error updating room category", error });
  }
};

exports.deleteRoomCategory = async (req, res) => {
  try {
    const roomCategory = await RoomCategory.findByPk(req.params.id);
    if (!roomCategory) {
      return res.status(404).json({ message: "Room Category not found" });
    }

    await roomCategory.destroy();
    res.status(200).json({ message: "Room Category deleted successfully." });
  } catch (error) {
    next({ userError: "Error deleting room category", error });
  }
};
