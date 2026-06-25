const { DataTypes } = require("sequelize");
const sequelize = require("../../utils/database");
const Room = require(".");

const RoomImage = sequelize.define(
  "room_image",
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
    image_url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "room_images",
    timestamps: false,
  }
);

module.exports = RoomImage;
