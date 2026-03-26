const {
  createTask, findTaskById, findTasksByUser,
  findAllTasks, updateTask, deleteTask
} = require('../models/taskModel');
const { successResponse, errorResponse } = require('../utils/response');

async function getTasks(req, res, next) {
  try {
    const { status, priority } = req.query;
    const filters = {};
    if (status) filters.status = status;
    if (priority) filters.priority = priority;

    let tasks;
    if (req.user.role === 'admin') {
      tasks = findAllTasks(filters);
    } else {
      tasks = findTasksByUser(req.user.id, filters);
    }

    return successResponse(res, { tasks, count: tasks.length }, 'Tasks fetched');
  } catch (err) {
    next(err);
  }
}

async function getTask(req, res, next) {
  try {
    const task = findTaskById(req.params.id);
    if (!task) return errorResponse(res, 'Task not found.', 404);

    if (req.user.role !== 'admin' && task.user_id !== req.user.id) {
      return errorResponse(res, 'Forbidden.', 403);
    }

    return successResponse(res, { task }, 'Task fetched');
  } catch (err) {
    next(err);
  }
}

async function createTaskHandler(req, res, next) {
  try {
    const { title, description, status, priority } = req.body;
    const task = createTask({ title, description, status, priority, user_id: req.user.id });
    return successResponse(res, { task }, 'Task created', 201);
  } catch (err) {
    next(err);
  }
}

async function updateTaskHandler(req, res, next) {
  try {
    const task = findTaskById(req.params.id);
    if (!task) return errorResponse(res, 'Task not found.', 404);

    if (req.user.role !== 'admin' && task.user_id !== req.user.id) {
      return errorResponse(res, 'Forbidden.', 403);
    }

    const updated = updateTask(req.params.id, req.body);
    return successResponse(res, { task: updated }, 'Task updated');
  } catch (err) {
    next(err);
  }
}

async function deleteTaskHandler(req, res, next) {
  try {
    const task = findTaskById(req.params.id);
    if (!task) return errorResponse(res, 'Task not found.', 404);

    if (req.user.role !== 'admin' && task.user_id !== req.user.id) {
      return errorResponse(res, 'Forbidden.', 403);
    }

    deleteTask(req.params.id);
    return successResponse(res, null, 'Task deleted');
  } catch (err) {
    next(err);
  }
}

module.exports = { getTasks, getTask, createTaskHandler, updateTaskHandler, deleteTaskHandler };