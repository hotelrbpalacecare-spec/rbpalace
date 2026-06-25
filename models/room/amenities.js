const sequelize = require("../../utils/database");
const Room = require(".");
const { DataTypes } = require("sequelize");

const RoomAmenity = sequelize.define(
  "room_amenity",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    room_id: {
      type: DataTypes.INTEGER,
      references: {
        model: Room,
        key: "id",
      },
    },
    amenity_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "room_amenities",
    timestamps: false,
  }
);

module.exports = RoomAmenity;
