const mongoose = require("mongoose");

const LeaveSchema = new mongoose.Schema({
  name: String,
  type: { type: String, enum: ["Leave", "WFH"], default: "Leave" },
  from: String,
  to: String,
  status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
});

module.exports = mongoose.model("Leave", LeaveSchema);
