const nodemailer = require("nodemailer");
const CustomErrorHandler = require("./custom-error-handler");

const sendMessage = async (email, code) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "shahriyorqadirov@gmail.com",
        pass: process.env.APP_KEY,
      },
    });
    return await transporter.sendMail({
      from: "shahriyorqadirov@gmail.com",
      to: email,
      subject: "verification code",
      text: "tasdiqlash uchun",
      html: `<b style="font-size: 30px;"><b style="colour: blue;">${code}</b></b>`,
    });
  } catch (error) {
   throw CustomErrorHandler.BadRequest(error.message)
  }
};

module.exports = sendMessage