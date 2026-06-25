const { DataTypes } = require("sequelize");
const sequelize = require("../utils/database");
const User = require("./users");
const Room = require("./room");

const Booking = sequelize.define(
  "booking",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      references: {
        model: User,
        key: "id",
      },
    },
    room_id: {
      type: DataTypes.INTEGER,
      references: {
        model: Room,
        key: "id",
      },
    },
    check_in: {
      type: DataTypes.DATE,
    },
    check_out: {
      type: DataTypes.DATE,
    },
    subTotal: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    totalTax: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    totalAmount: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("confirmed", "cancelled"),
      defaultValue: "confirmed",
    },
    paymentMethod: {
      type: DataTypes.ENUM("unpaid", "cash", "online"),
      defaultValue: "online",
    },
    category: {
      type: DataTypes.ENUM(
        "cp_price",
        "cp_single_price",
        "cp_double_price",
        "map_single_price",
        "map_double_price"
      ),
      defaultValue: "cp_price",
    },
    noOfRooms: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    noOfGuests: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
  },
  {
    tableName: "bookings",
    timestamps: false,
  }
);

module.exports = Booking;
