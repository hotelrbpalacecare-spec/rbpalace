const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const { filesUpload } = require("../middlewares/multerMiddleware");
const {
  getAllCareersDetails,
  createCareer,
  deleteCareerDetail,
} = require("../controllers/careers");

const router = express.Router();

router.get("/", authMiddleware(["admin"]), getAllCareersDetails);

router.post("/", filesUpload.single("resume_file"), createCareer);

router.delete("/:id", authMiddleware(["admin"]), deleteCareerDetail);

module.exports = router;
