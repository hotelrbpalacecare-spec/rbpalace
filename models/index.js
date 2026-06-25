const RoomAmenity = require("./room/amenities");
const User = require("./users");
const Booking = require("./bookings");
const Room = require("./room");
const RoomImage = require("./room/images");
const RoomCategory = require("./room/categories");
const Transaction = require("./transactions");

RoomCategory.hasMany(Room, { foreignKey: "category_id" });
Room.belongsTo(RoomCategory, { foreignKey: "category_id" });

Room.hasMany(RoomAmenity, { foreignKey: "room_id" });
RoomAmenity.belongsTo(Room, { foreignKey: "room_id" });

Room.hasMany(RoomImage, { foreignKey: "room_id" });
RoomImage.belongsTo(Room, { foreignKey: "room_id" });

User.hasMany(Booking, { foreignKey: "user_id" });
Booking.belongsTo(User, { foreignKey: "user_id" });

Room.hasMany(Booking, { foreignKey: "room_id" });
Booking.belongsTo(Room, { foreignKey: "room_id" });

Booking.hasMany(Transaction, { foreignKey: "booking_id", as: "transactions" });
Transaction.belongsTo(Booking, { foreignKey: "booking_id", as: "booking" });

module.exports = {
  User,
  Booking,
  Transaction,
  Room,
  RoomImage,
  RoomAmenity,
  RoomCategory,
};
