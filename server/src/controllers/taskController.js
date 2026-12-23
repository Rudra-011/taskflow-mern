const Task = require('../models/Task');

// CREATE
const createTask = async (req, res) => {
  const task = await Task.create(req.validated);

  res.status(201).json(task);
};

// READ ALL, SEARCH AND FILTER
const getTasks = async (req, res) => {
  const {
    search,
    priority,
    status,
    sort,
  } = req.validated;

  const filter = {};

  if (priority) {
    filter.priority = priority;
  }

  if (status) {
    filter.status = status;
  }

  if (search) {
    const safeSearch = search.replace(
      /[.*+?^${}()|[\]\\]/g,
      '\\$&'
    );

    filter.$or = [
      {
        title: {
          $regex: safeSearch,
          $options: 'i',
        },
      },
      {
        description: {
          $regex: safeSearch,
          $options: 'i',
        },
      },
    ];
  }

  const tasks = await Task.find(filter).sort({
    createdAt: sort === 'oldest' ? 1 : -1,
  });

  res.json(tasks);
};

// READ SINGLE TASK
const getTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      message: 'Task not found',
    });
  }

  res.json(task);
};

// UPDATE
const updateTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    {
      $set: req.validated,
    },
    {
      returnDocument: 'after',
      runValidators: true,
    }
  );

  if (!task) {
    return res.status(404).json({
      message: 'Task not found',
    });
  }

  res.json(task);
};

// DELETE
const deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(
    req.params.id
  );

  if (!task) {
    return res.status(404).json({
      message: 'Task not found',
    });
  }

  res.status(204).send();
};

// OVERDUE TASK FILTER
const overdueFilter = () => ({
  deadline: {
    $ne: null,
    $lt: new Date(),
  },
  status: {
    $ne: 'done',
  },
});

// GET OVERDUE TASKS
const getOverdue = async (req, res) => {
  const tasks = await Task.find(
    overdueFilter()
  ).sort({
    deadline: 1,
  });

  res.json(tasks);
};

// DASHBOARD STATISTICS
// Calculate all statistics using one aggregation query
const getStats = async (req, res) => {
  const now = new Date();

  const [stats] = await Task.aggregate([
    {
      $group: {
        _id: null,

        total: {
          $sum: 1,
        },

        todo: {
          $sum: {
            $cond: [
              { $eq: ['$status', 'todo'] },
              1,
              0,
            ],
          },
        },

        inProgress: {
          $sum: {
            $cond: [
              { $eq: ['$status', 'in-progress'] },
              1,
              0,
            ],
          },
        },

        done: {
          $sum: {
            $cond: [
              { $eq: ['$status', 'done'] },
              1,
              0,
            ],
          },
        },

        overdue: {
          $sum: {
            $cond: [
              {
                $and: [
                  {
                    $eq: [
                      { $type: '$deadline' },
                      'date',
                    ],
                  },
                  {
                    $lt: ['$deadline', now],
                  },
                  {
                    $ne: ['$status', 'done'],
                  },
                ],
              },
              1,
              0,
            ],
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        total: 1,
        todo: 1,
        inProgress: 1,
        done: 1,
        overdue: 1,
      },
    },
  ]);

  // Return zero statistics when no tasks exist
  res.json(
    stats || {
      total: 0,
      todo: 0,
      inProgress: 0,
      done: 0,
      overdue: 0,
    }
  );
};

// EXPORT CONTROLLERS
module.exports = {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  getStats,
  getOverdue,
};