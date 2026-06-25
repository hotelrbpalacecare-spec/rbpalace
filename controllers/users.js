const jwt = require("jsonwebtoken");
const sendMail = require("../utils/sendEmail");
const { randomInt } = require("crypto");
const bcrypt = require("bcryptjs");
const { User } = require("../models");
const { Op, where } = require("sequelize");

const temporaryUserData = {};

function cleanupExpiredTemporaryUserData() {
  const currentTime = Date.now();
  for (const email in temporaryUserData) {
    if (temporaryUserData[email.toLowerCase()]?.expiryTime <= currentTime) {
      delete temporaryUserData[email.toLowerCase()];
    }
  }
  console.log("Temporary User Data Cleared Successfully");
}
setInterval(cleanupExpiredTemporaryUserData, 60 * 60 * 1000);

function generateOTP() {
  return randomInt(100000, 999999);
}

const getRegisterOTP = async (req, res, next) => {
  try {
    const { email, contact } = req.body;

    const existingUser = await User.findOne({
      where: {
        [Op.or]: [{ email: email.toLowerCase() }, { contact }],
      },
    });

    if (existingUser) {
      return res
        .status(400)
        .json({ error: "Email or Contact already registered" });
    }

    const emailOTP = generateOTP();
    await sendMail({
      email,
      subject: "Verification Mail for Registration",
      message: `Your account verification OTP is: ${emailOTP}`,
    });

    temporaryUserData[email.toLowerCase()] = {
      email: email.toLowerCase(),
      contact,
      emailOTP,
      expiresIn: Date.now() + 5 * 60 * 1000,
    };

    res.status(201).json({ message: "OTP sent to email." });
  } catch (error) {
    res.status(500);
    next({ userError: "Error sending OTP", error });
  }
};

const registerUserWithOTP = async (req, res, next) => {
  try {
    const { name, email, contact, address, emailOTP, password } = req.body;
    const userData = temporaryUserData[email?.toLowerCase()];

    const currentTime = Date.now();

    if (
      userData?.email?.toLowerCase() !== email?.toLowerCase() ||
      userData?.contact != contact ||
      userData?.emailOTP != emailOTP ||
      userData?.expiresIn < currentTime
    ) {
      return res.status(403).json({ error: "Invalid Details" });
    }

    const existingUser = await User.findOne({
      where: {
        [Op.or]: [{ email: email?.toLowerCase() }, { contact: contact }],
      },
    });

    if (!existingUser) {
      const user = await User.create({
        name,
        email: email?.toLowerCase(),
        contact,
        address,
        password,
      });

      delete temporaryUserData[email?.toLowerCase()];

      const token = jwt.sign(
        { userId: user.id, role: user.role },
        process.env.JWT_SECRET,
        {
          expiresIn: process.env.JWT_EXPIRE || "1d",
        }
      );

      res.status(201).json({
        message: "Registration Successful",
        token,
        name: user.name,
        role: user.role,
      });
    } else {
      res.status(400).json({ error: "Email or Contact already registered" });
    }
  } catch (error) {
    console.error(error);
    res.status(500);
    next({ userError: "Failed to register", error });
  }
};

const getForgotPasswordOTP = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ where: { email: email.toLowerCase() } });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const emailOTP = generateOTP();
    await sendMail({
      email,
      subject: "Forgot Password OTP",
      message: `Your account password reset OTP is: ${emailOTP}`,
    });

    temporaryUserData[email.toLowerCase()] = {
      email: email.toLowerCase(),
      emailOTP,
      expiresIn: Date.now() + 5 * 60 * 1000,
    };

    res.status(201).json({ message: "OTP sent successfully." });
  } catch (error) {
    res.status(500);
    next({ userError: "Error sending OTP", error });
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const { email, emailOTP, password } = req.body;
    const user = await User.findOne({ where: { email: email.toLowerCase() } });
    const userData = temporaryUserData[email.toLowerCase()];

    if (
      !userData ||
      userData.emailOTP !== emailOTP ||
      userData.expiresIn < Date.now()
    ) {
      return res.status(403).json({ error: "Invalid or expired OTP" });
    }

    user.password = password;
    await user.save();

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRE || "1d",
      }
    );

    delete temporaryUserData[email.toLowerCase()];

    res.status(200).json({
      message: "Password reset successfully",
      token,
      name: user.name,
      role: user.role,
    });
  } catch (error) {
    res.status(500);
    next({ userError: "Failed to reset password", error });
  }
};

const loginWithPassword = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email: email.toLowerCase() } });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const isEqual = await bcrypt.compare(password, user.password);
    if (!isEqual) {
      return res.status(401).json({ error: "Wrong password" });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRE || "1d",
      }
    );

    res.status(200).json({
      message: "Logged in successfully",
      token,
      name: user.name,
      role: user.role,
    });
  } catch (error) {
    res.status(500);
    next({ userError: "Failed to login", error });
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ["password"] } });
    res.status(200).json(users);
  } catch (error) {
    res.status(500);
    next({ userError: "Error getting users", error });
  }
};

const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id, {
      attributes: { exclude: ["password"] },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500);
    next({ userError: "Error getting user", error });
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { name, email, contact, address, status } = req.body;
    const { id, role } = req.user;

    let whereCond = {};
    let updatedData = {};

    if (role === "admin") {
      whereCond = { id: req.body.id || id };
      updatedData = {
        name,
        email,
        contact,
        address,
        status,
        role: req.body.role,
      };
    } else {
      whereCond = { id };
      updatedData = { name, contact, address };
    }

    const existingUser = await User.findByPk(req.body.id || id);

    if (!existingUser) {
      return res.status(404).json({ error: "User not found" });
    }

    await User.update(updatedData, { where: whereCond });

    res.status(200).json({ message: "User updated successfully" });
  } catch (error) {
    res.status(500);
    next({ userError: "Failed to update user", error });
  }
};

const updatePassword = async (req, res, next) => {
  try {
    const { currPassword, newPassword } = req.body;
    const { id: userId } = req.user;

    let user = await User.findOne({
      where: { id: userId },
      attributes: ["id", "password"],
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    const isEqual = await user.isValidPassword(currPassword);

    if (!isEqual) {
      return res.status(401).json({ error: "Wrong password" });
    }

    console.log(userId, currPassword, newPassword);
    user.password = newPassword;
    await user.save();

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500);
    next({ userError: "Failed to update password", error });
  }
};

const deleteUser = async (req, res, next) => {
  try {
    await User.destroy({ where: { id: req.params.id } });
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500);
    next({ userError: "Failed to delete user", error });
  }
};

module.exports = {
  getRegisterOTP,
  registerUserWithOTP,
  getForgotPasswordOTP,
  forgotPassword,
  loginWithPassword,
  getAllUsers,
  getUserById,
  updateUser,
  updatePassword,
  deleteUser,
};
