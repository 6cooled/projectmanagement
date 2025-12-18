
const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
 text: String,
    projectId: String,
    time: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Activity", TaskSchema);
