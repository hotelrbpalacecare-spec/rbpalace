const multer = require("multer");
const crypto = require("crypto");
const path = require("path");
const fs = require("fs");

const generateUniqueFilename = () => {
  return crypto.randomBytes(20).toString("hex");
};

const createDestinationFolders = () => {
  const roomsImagesUploadDir = `${process.env.MAIN_DIR}/${
    process.env.ROOM_IMAGES_DIR
  }/${new Date().getFullYear()}/${("0" + (new Date().getMonth() + 1)).slice(
    -2
  )}`;
  const resumeUploadDir = `${process.env.MAIN_DIR}/${
    process.env.RESUME_DIR
  }/${new Date().getFullYear()}/${("0" + (new Date().getMonth() + 1)).slice(
    -2
  )}`;

  try {
    if (!fs.existsSync(roomsImagesUploadDir)) {
      fs.mkdirSync(roomsImagesUploadDir, { recursive: true });
      console.log(`Created directory: ${roomsImagesUploadDir}`);
    }
    if (!fs.existsSync(resumeUploadDir)) {
      fs.mkdirSync(resumeUploadDir, { recursive: true });
      console.log(`Created directory: ${resumeUploadDir}`);
    }
  } catch (error) {
    console.error(`Error creating destination folders: ${error.message}`);
  }
};

const filesStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    createDestinationFolders();
    if (file.fieldname === "room_images" || file.fieldname === "room_image") {
      cb(
        null,
        `${process.env.MAIN_DIR}/${
          process.env.ROOM_IMAGES_DIR
        }/${new Date().getFullYear()}/${(
          "0" +
          (new Date().getMonth() + 1)
        ).slice(-2)}`
      );
    }
    if (file.fieldname === "resume_file") {
      cb(
        null,
        `${process.env.MAIN_DIR}/${
          process.env.RESUME_DIR
        }/${new Date().getFullYear()}/${(
          "0" +
          (new Date().getMonth() + 1)
        ).slice(-2)}`
      );
    }
  },
  filename: function (req, file, cb) {
    const uniqueFilename = generateUniqueFilename();
    const timestamp = new Date();
    const fileExtension = path.extname(file.originalname);
    const formattedDate = `${("0" + timestamp.getDate()).slice(-2)}-${(
      "0" +
      (timestamp.getMonth() + 1)
    ).slice(-2)}-${timestamp.getFullYear()}`;
    cb(null, `${formattedDate}-${uniqueFilename}${fileExtension}`);
  },
});

const filesUpload = multer({
  storage: filesStorage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20MB limit
  fileFilter: (req, file, cb) => {
    const allowedMimeTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "application/pdf",
    ];
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new Error("Invalid file type. Only JPG, PNG, PDF and GIF are allowed.")
      );
    }
  },
});

module.exports = { filesUpload };
