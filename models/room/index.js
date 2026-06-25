const { DataTypes, Op } = require("sequelize");
const sequelize = require("../../utils/database");
const RoomCategory = require("./categories");
const slugify = require("slugify");

const Room = sequelize.define(
  "room",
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
    description: {
      type: DataTypes.TEXT,
    },
    slug: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    cp_price: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    cp_single_price: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    cp_double_price: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    map_single_price: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    map_double_price: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    category_id: {
      type: DataTypes.INTEGER,
      references: {
        model: RoomCategory,
        key: "id",
      },
    },
    status: {
      type: DataTypes.ENUM("available", "unavailable", "booked"),
      defaultValue: "available",
    },
    type: {
      type: DataTypes.ENUM("room", "eventSpace"),
      defaultValue: "room",
    },
  },
  {
    tableName: "rooms",
    hooks: {
      beforeSave: async (room, options) => {
        if (room.name) {
          let slug = slugify(room.name, {
            lower: true,
            strict: true,
            replacement: "-",
          });

          let slugExists = true;
          let counter = 1;
          let uniqueSlug = slug;

          while (slugExists) {
            const existingRoom = await room.constructor.findOne({
              where: { slug: uniqueSlug, id: { [Op.ne]: room.id } },
            });

            if (!existingRoom) {
              slugExists = false;
            } else {
              uniqueSlug = `${slug}-${counter++}`;
            }
          }

          room.slug = uniqueSlug;
        }
      },
    },
  }
);

module.exports = Room;
