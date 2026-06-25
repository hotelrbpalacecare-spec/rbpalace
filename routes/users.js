const express = require("express");
const {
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
} = require("../controllers/users");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/register/otp", getRegisterOTP);
router.post("/register", registerUserWithOTP);

router.post("/forgot-password/otp", getForgotPasswordOTP);
router.post("/forgot-password", forgotPassword);
router.post("/login", loginWithPassword);

router.get("/", authMiddleware(["admin"]), getAllUsers);
router.get("/:id", authMiddleware(["admin", "user"]), getUserById);
router.put("/password", authMiddleware(["user"]), updatePassword);
router.put("/", authMiddleware(["admin", "user"]), updateUser);
router.delete("/:id", authMiddleware(["admin"]), deleteUser);

module.exports = router;
