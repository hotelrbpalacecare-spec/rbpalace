const sendMailToAdmins = require("./adminMailSender");

const internalServerErrorHandler = async (err, req, res, next) => {
  // if (res.statusCode === 500) {
  // }
  console.error("Admin notified of 500 error");

  console.log(err);

  await sendMailToAdmins(
    "Server Error: 500",
    `An error occurred on the server.\n\nError Details:\n${err?.error.stack}`
  );

  res.status(500).json({
    error: err.userError,
    // error: err.error.stack,
  });
};

module.exports = internalServerErrorHandler;
