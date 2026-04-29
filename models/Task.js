const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },

  completed: { type: Boolean, default: false },

  startDate: {
    type: Date
  },

  dueDate: {
    type: Date
  },

  priority: {
    type: String,
    default: "Low"
  }
});

module.exports = mongoose.model("Task", taskSchema);