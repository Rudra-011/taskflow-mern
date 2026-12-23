const Task = require('../models/Task');

// CREATE
const createTask = async (req, res) => {
  const task = await Task.create(req.validated);
  res.status(201).json(task);
};

// READ ALL, SEARCH AND FILTER
const getTasks = async (req, res) => {
  const { search, priority, status, sort } = req.validated;
  const filter = {};

  if (priority) filter.priority = priority;
  if (status) filter.status = status;

  if (search) {
    const safeSearch = search.replace(
      /[.*+?^${}()|[\]\\]/g, '\\$&'
    );

    filter.$or = [
      { title: { $regex: safeSearch, $options: 'i' } },
      { description: { $regex: safeSearch, $options: 'i' } }
    ];
  }

  const tasks = await Task.find(filter).sort({
    createdAt: sort === 'oldest' ? 1 : -1
  });

  res.json(tasks);
};

// READ SINGLE TASK
const getTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  res.json(task);
};

// UPDATE
const updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { $set: req.validated },
    { returnDocument: 'after', runValidators: true }
  );

  if (!task) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  res.json(task);
};

// DELETE
const deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  res.status(204).send();
};

// OVERDUE TASK FILTER
const overdueFilter = () => ({
  deadline: { $ne: null, $lt: new Date() },
  status: { $ne: 'done' }
});

// GET OVERDUE TASKS
const getOverdue = async (req, res) => {
  const tasks = await Task.find(overdueFilter())
    .sort({ deadline: 1 });

  res.json(tasks);
};

// DASHBOARD STATISTICS
const getStats = async (req, res) => {
  const [total, todo, inProgress, done, overdue] =
    await Promise.all([
      Task.countDocuments(),
      Task.countDocuments({ status: 'todo' }),
      Task.countDocuments({ status: 'in-progress' }),
      Task.countDocuments({ status: 'done' }),
      Task.countDocuments(overdueFilter())
    ]);

  res.json({
    total,
    todo,
    inProgress,
    done,
    overdue
  });
};

module.exports = {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  getStats,
  getOverdue
};