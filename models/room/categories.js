const { DataTypes } = require("sequelize");
const sequelize = require("../../utils/database");

const RoomCategory = sequelize.define(
  "room_category",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "room_categories",
    timestamps: false,
  }
);

module.exports = RoomCategory;
