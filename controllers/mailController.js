const Mail = require("../models/mailModel");
const sendMail = require("../services/mailService");

exports.sendMailController = async (req, res) => {
  try {
    const { to, subject, text } = req.body;

    // Send Mail
    await sendMail(to, subject, text);

    // Save to DB
    const newMail = new Mail({ to, subject, text });
    await newMail.save();

    res.status(200).json({
      success: true,
      message: "Mail Sent and Saved"
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};