const { Op } = require("sequelize");
const { RoomAmenity, RoomImage, Room, RoomCategory } = require("../../models");

exports.getAllRooms = async (req, res, next) => {
  const {
    name,
    description,
    minPrice,
    maxPrice,
    category_id,
    status,
    amenities,
    sortBy,
    order = "ASC",
    limit = 10,
    page = 1,
    type = "room",
  } = req.query;

  const offset = (page - 1) * limit;

  let where = {};
  let include = [{ model: RoomAmenity }, { model: RoomImage }];

  if (name) {
    where.name = { [Op.like]: `%${name}%` };
  }
  if (description) {
    where.description = { [Op.like]: `%${description}%` };
  }

  if (minPrice || maxPrice) {
    where = {
      [Op.or]: [
        {
          cp_price: {
            [Op.between]: [minPrice || 0, maxPrice || Number.MAX_VALUE],
          },
        },
        {
          cp_single_price: {
            [Op.between]: [minPrice || 0, maxPrice || Number.MAX_VALUE],
          },
        },
        {
          cp_double_price: {
            [Op.between]: [minPrice || 0, maxPrice || Number.MAX_VALUE],
          },
        },
        {
          map_single_price: {
            [Op.between]: [minPrice || 0, maxPrice || Number.MAX_VALUE],
          },
        },
        {
          map_double_price: {
            [Op.between]: [minPrice || 0, maxPrice || Number.MAX_VALUE],
          },
        },
      ],
    };
  }

  if (category_id) {
    where.category_id = category_id;
  }

  if (status) {
    where.status = status;
  }

  if (amenities && amenities.length > 0) {
    include.push({
      model: RoomAmenity,
      where: {
        amenity_name: {
          [Op.in]: amenities,
        },
      },
    });
  }

  if (!req?.user || req?.user?.role !== "admin") {
    console.log(req.user);
    where.status = "available";
  }

  where.type = type;

  const orderBy = sortBy
    ? [[sortBy, order.toUpperCase()]]
    : [["createdAt", "DESC"]];

  try {
    const rooms = await Room.findAndCountAll({
      where,
      include,
      order: orderBy,
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    const totalPages = Math.ceil(rooms.count / limit);

    res.status(200).json({
      totalItems: rooms.count,
      totalPages,
      currentPage: parseInt(page),
      rooms: rooms.rows,
    });
  } catch (error) {
    res.status(500);
    next({ userError: "Error fetching rooms", error });
  }
};

exports.getRoomById = async (req, res, next) => {
  try {
    const room = await Room.findByPk(req.params.id, {
      include: [RoomAmenity, RoomImage],
    });
    if (!room) {
      return res.status(404).json({ userError: "Room not found" });
    }
    res.status(200).json(room);
  } catch (error) {
    res.status(500);
    next({ userError: "Error fetching the room", error });
  }
};

exports.getRoomBySlug = async (req, res, next) => {
  const { slug } = req.params;

  try {
    const room = await Room.findOne({
      where: { slug },
      include: [
        { model: RoomCategory },
        { model: RoomAmenity },
        { model: RoomImage },
      ],
    });

    if (!room) {
      return res.status(404).json({ userError: "Room not found" });
    }

    res.status(200).json(room);
  } catch (error) {
    res.status(500);
    next({ userError: "Error fetching room by slug", error });
  }
};

exports.createRoom = async (req, res, next) => {
  const {
    name,
    description,
    cp_price,
    cp_single_price,
    cp_double_price,
    map_single_price,
    map_double_price,
    category_id,
    amenities,
    type,
  } = req.body;

  try {
    const newRoom = await Room.create({
      name,
      slug: name,
      description,
      cp_price,
      cp_single_price,
      cp_double_price,
      map_single_price,
      map_double_price,
      category_id,
      type,
    });

    if (amenities && amenities.length > 0) {
      const amenitiesData = amenities.map((amenityName) => ({
        room_id: newRoom.id,
        amenity_name: amenityName,
      }));
      await RoomAmenity.bulkCreate(amenitiesData);
    }

    if (req.files) {
      const imagesData = req.files.map((file) => ({
        room_id: newRoom.id,
        image_url: file.path,
      }));
      await RoomImage.bulkCreate(imagesData);
    }

    res
      .status(201)
      .json({ message: "Room created successfully", room: newRoom });
  } catch (error) {
    res.status(500);
    next({ userError: "Error creating room", error });
  }
};

exports.updateRoom = async (req, res, next) => {
  const {
    name,
    description,
    cp_price,
    cp_single_price,
    cp_double_price,
    map_single_price,
    map_double_price,
    category_id,
    status,
    amenities,
  } = req.body;

  try {
    const room = await Room.findByPk(req.params.id);
    if (!room) {
      return res.status(404).json({ userError: "Room not found" });
    }

    room.name = name || room.name;
    room.description = description || room.description;
    room.cp_price = cp_price || room.cp_price;
    room.cp_single_price = cp_single_price || room.cp_single_price;
    room.cp_double_price = cp_double_price || room.cp_double_price;
    room.map_single_price = map_single_price || room.map_single_price;
    room.map_double_price = map_double_price || room.map_double_price;
    room.category_id = category_id || room.category_id;
    room.status = status || room.status;
    await room.save();

    if (amenities && amenities.length > 0) {
      await RoomAmenity.destroy({ where: { room_id: room.id } });
      const newAmenities = amenities.map((amenityName) => ({
        room_id: room.id,
        amenity_name: amenityName,
      }));
      await RoomAmenity.bulkCreate(newAmenities);
    }

    if (req.files && req.files.room_images) {
      await RoomImage.destroy({ where: { room_id: room.id } });
      const imagesData = req.files.room_images.map((file) => ({
        room_id: room.id,
        image_url: file.path,
      }));
      await RoomImage.bulkCreate(imagesData);
    }

    res.status(200).json({ message: "Room updated successfully", room });
  } catch (error) {
    res.status(500);
    next({ userError: "Error updating room", error });
  }
};

exports.deleteRoom = async (req, res, next) => {
  try {
    const room = await Room.findByPk(req.params.id);
    if (!room) {
      return res.status(404).json({ userError: "Room not found" });
    }

    await RoomAmenity.destroy({ where: { room_id: room.id } });
    await RoomImage.destroy({ where: { room_id: room.id } });
    await room.destroy();

    res.status(200).json({ message: "Room deleted successfully" });
  } catch (error) {
    res.status(500);
    next({ userError: "Error deleting room", error });
  }
};
