const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  title: String,
  projectId: String,
  assignedTo: String,
  status: String
});

module.exports = mongoose.model("Task", TaskSchema);

