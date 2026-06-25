const Careers = require("../models/careers");
const fs = require("fs");

const createCareer = async (req, res, next) => {
  try {
    const { name, email, contact, position } = req.body;

    if (!name || !email || !contact || !position || !req.file.path) {
      return res.status(403).json({ error: "Invalid Details" });
    }

    const career = await Careers.create({
      name,
      email: email?.toLowerCase(),
      contact,
      position,
      resume_url: req.file.path,
    });

    res.status(201).json({
      message: "Career Detail submitted Successful",
    });
  } catch (error) {
    console.error(error);
    res.status(500);
    next({ userError: "Failed to create career detail", error });
  }
};

const getAllCareersDetails = async (req, res, next) => {
  try {
    const careerDetails = await Careers.findAll();
    res.status(200).json(careerDetails);
  } catch (error) {
    res.status(500);
    next({ userError: "Error getting career detail", error });
  }
};

const deleteCareerDetail = async (req, res, next) => {
  try {
    const career = await Careers.findByPk(req.params.id);
    if (!career) {
      return res.status(404).json({ message: "Career Detail not found" });
    }

    fs.unlinkSync(career.resume_url);

    await career.destroy();
    res.status(200).json({ message: "Career detail deleted successfully." });
  } catch (error) {
    next({ userError: "Error deleting career detail", error });
  }
};

module.exports = {
  createCareer,
  getAllCareersDetails,
  deleteCareerDetail,
};
