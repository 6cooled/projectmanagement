const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  name: String,
  description: String,
  createdBy: String,
  deadline: {
  type: Date,
  required: true,
},
notified: {
  type: Boolean,
  default: false,
},
userEmail: {
  type: String,
  required: true,
},

});






module.exports = mongoose.model("Project", ProjectSchema);
