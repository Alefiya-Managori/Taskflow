const express = require('express');
const router = express.Router();
const {
  getTasks, getTask, createTaskHandler,
  updateTaskHandler, deleteTaskHandler
} = require('../controllers/taskController');
const { authenticate } = require('../middleware/auth');
const { createTaskValidators, updateTaskValidators } = require('../validators/taskValidators');
const { validate } = require('../middleware/validate');

router.use(authenticate);

router.get('/', getTasks);
router.get('/:id', getTask);
router.post('/', createTaskValidators, validate, createTaskHandler);
router.put('/:id', updateTaskValidators, validate, updateTaskHandler);
router.delete('/:id', deleteTaskHandler);

module.exports = router;