const Task = require("../models/Task");

exports.getTasks = async (req, res) => {
  const search = req.query.search || "";

  const tasks = await Task.find({
    title: { $regex: search, $options: "i" }
  });

  res.render("dashboard", { tasks });
};
// Add task
exports.addTask = async (req, res) => {
  const { title, dueDate, startDate, priority } = req.body;

  await Task.create({
    title,
    dueDate,
    startDate,
    priority   // ✅ this was missing or ignored
  });

  res.redirect("/");
};

// Toggle complete
exports.toggleTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.completed = !task.completed;
  await task.save();
  res.redirect("/");
};

// Delete
exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.redirect("/");
};


exports.updateTask = async (req, res) => {
  const { title, startDate, dueDate, priority } = req.body;

  await Task.findByIdAndUpdate(req.params.id, {
    title,
    startDate,
    dueDate,
    priority
  });

  res.redirect("/");
};