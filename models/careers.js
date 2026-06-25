const { DataTypes } = require("sequelize");
const sequelize = require("../utils/database");

const Careers = sequelize.define("Careers", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  contact: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  position: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  resume_url: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = Careers;
