const express = require('express');
const mongoose = require('mongoose');
const controller = require('../controllers/taskController');

const {
  validate,
  createSchema,
  updateSchema,
  querySchema
} = require('../middleware/validation');

const router = express.Router();

// Validate MongoDB ObjectId
router.param('id', (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({
      message: 'Invalid task ID'
    });
  }

  next();
});

// Dashboard routes
router.get('/stats', controller.getStats);
router.get('/overdue', controller.getOverdue);

// CRUD routes
router.get(
  '/',
  validate(querySchema, 'query'),
  controller.getTasks
);

router.post(
  '/',
  validate(createSchema),
  controller.createTask
);

router.get('/:id', controller.getTask);

router.patch(
  '/:id',
  validate(updateSchema),
  controller.updateTask
);

router.delete('/:id', controller.deleteTask);

module.exports = router;