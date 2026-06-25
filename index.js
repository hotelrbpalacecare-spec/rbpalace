require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const path = require("path");

const routes = require("./routes");

const sequelize = require("./utils/database");
const internalServerErrorHandler = require("./utils/serverErrorHandler");
const sendEmail = require("./utils/sendEmail");
const sendMailToAdmins = require("./utils/adminMailSender");
require("./utils/dbcon");

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json({ extended: false }));

const port = process.env.PORT || 5500;

// app.use(
//   `/${process.env.MAIN_DIR}/${process.env.AD_IMAGES_DIR}`,
//   express.static(
//     path.join(__dirname, `${process.env.MAIN_DIR}/${process.env.AD_IMAGES_DIR}`)
//   )
// );
app.use(
  `/${process.env.MAIN_DIR}/${process.env.ROOM_IMAGES_DIR}`,
  express.static(
    path.join(
      __dirname,
      `${process.env.MAIN_DIR}/${process.env.ROOM_IMAGES_DIR}`,
    ),
  ),
);
app.use(
  `/${process.env.MAIN_DIR}/${process.env.RESUME_DIR}`,
  express.static(
    path.join(__dirname, `${process.env.MAIN_DIR}/${process.env.RESUME_DIR}`),
  ),
);

app.use("/", routes);

app.use(internalServerErrorHandler);

sequelize
  .sync({ logging: false, alter: false, force: false })
  .then(() => {
    console.log("DB synced.");
    // Only start server locally (not on Vercel)
    if (process.env.NODE_ENV !== "production") {
      console.log(`Server started on port: http://localhost:${port}`);
      app.listen(port);
    }
  })
  .catch(async (error) => {
    console.error(error);
    try {
      await sendEmail({
        email: process.env.ADMIN_EMAIL,
        subject: "Database Connection Error",
        message: `Error Message:\n${error.stack}`,
      });
    } catch (err) {
      console.error(err);
    }
  });

module.exports = app;

process.on("uncaughtException", async (error) => {
  console.error("Uncaught Exception:", error);

  await sendMailToAdmins(
    "Server Crash Detected: Unhandled Exception",
    error.stack,
  );
  process.exit(1);
});

process.on("unhandledRejection", async (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);

  await sendMailToAdmins(
    "Server Crash Detected: Unhandled Rejection",
    reason.stack,
  );
  process.exit(1);
});
