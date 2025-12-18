const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({
  name: String,
  role: String,
  online: { type: Boolean, default: false },
  loginTime: { type: String, default: "-" },
});

module.exports = mongoose.model("Attendance", AttendanceSchema);
