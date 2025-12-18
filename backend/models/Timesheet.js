const mongoose = require("mongoose");

const TimesheetSchema = new mongoose.Schema({
  date: { type: String, default: new Date().toDateString() },
  login: String,
  breakStart: String,
  breakEnd: String,
  logout: String,
});

module.exports = mongoose.model("Timesheet", TimesheetSchema);
