const mongoose = require("mongoose");

const mailSchema = new mongoose.Schema({
  to: String,
  subject: String,
  text: String,
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Mail", mailSchema);