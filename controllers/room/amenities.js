const { RoomAmenity, Room } = require("../../models");

exports.getAllRoomAmenities = async (req, res, next) => {
  try {
    const roomAmenities = await RoomAmenity.findAll();
    res.status(200).json(roomAmenities);
  } catch (error) {
    next({ userError: "Error fetching room amenities", error });
  }
};

exports.getAmenitiesByRoomId = async (req, res, next) => {
  try {
    const roomAmenities = await RoomAmenity.findAll({
      where: { room_id: req.params.room_id },
    });
    if (!roomAmenities || roomAmenities.length === 0) {
      return res
        .status(404)
        .json({ userError: "No amenities found for this room." });
    }
    res.status(200).json(roomAmenities);
  } catch (error) {
    next({ userError: "Error fetching room amenities", error });
  }
};

exports.createRoomAmenity = async (req, res, next) => {
  const { room_id, amenity_name } = req.body;
  try {
    const room = await Room.findByPk(room_id);
    if (!room) {
      return res.status(404).json({ userError: "Room not found" });
    }

    const newRoomAmenity = await RoomAmenity.create({ room_id, amenity_name });
    res.status(201).json(newRoomAmenity);
  } catch (error) {
    next({ userError: "Error creating room amenity", error });
  }
};

exports.updateRoomAmenity = async (req, res, next) => {
  const { amenity_name } = req.body;
  try {
    const roomAmenity = await RoomAmenity.findByPk(req.params.id);
    if (!roomAmenity) {
      return res.status(404).json({ userError: "Room Amenity not found" });
    }

    roomAmenity.amenity_name = amenity_name;
    await roomAmenity.save();
    res.status(200).json(roomAmenity);
  } catch (error) {
    next({ userError: "Error updating room amenity", error });
  }
};

exports.deleteRoomAmenity = async (req, res, next) => {
  try {
    const roomAmenity = await RoomAmenity.findByPk(req.params.id);
    if (!roomAmenity) {
      return res.status(404).json({ userError: "Room Amenity not found" });
    }

    await roomAmenity.destroy();
    res.status(200).json({ message: "Room Amenity deleted successfully." });
  } catch (error) {
    next({ userError: "Error deleting room amenity", error });
  }
};
