const { User } = require("../models");
const sendEmail = require("./sendEmail");

const sendMailToAdmins = async (subject, message) => {
  try {
    const admins = await User.findAll({
      where: { role: "admin" },
      attributes: ["email"],
    });
    const adminEmails = admins.map((admin) => admin.email).join(", ");

    await sendEmail({
      email: adminEmails || process.env.SMPT_MAIL,
      subject,
      message,
    });
  } catch (err) {
    console.error(err);
  }
};

module.exports = sendMailToAdmins;
