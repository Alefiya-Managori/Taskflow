const { findAllUsers, findUserById, deleteUser } = require('../models/userModel');
const { findAllTasks } = require('../models/taskModel');
const { successResponse, errorResponse } = require('../utils/response');

async function getAllUsers(req, res, next) {
  try {
    const users = findAllUsers();
    return successResponse(res, { users, count: users.length }, 'Users fetched');
  } catch (err) {
    next(err);
  }
}

async function getUserById(req, res, next) {
  try {
    const user = findUserById(req.params.id);
    if (!user) return errorResponse(res, 'User not found.', 404);
    return successResponse(res, { user }, 'User fetched');
  } catch (err) {
    next(err);
  }
}

async function deleteUserHandler(req, res, next) {
  try {
    if (parseInt(req.params.id) === req.user.id) {
      return errorResponse(res, 'Cannot delete your own account.', 400);
    }
    const deleted = deleteUser(req.params.id);
    if (!deleted) return errorResponse(res, 'User not found.', 404);
    return successResponse(res, null, 'User deleted');
  } catch (err) {
    next(err);
  }
}

async function getStats(req, res, next) {
  try {
    const users = findAllUsers();
    const tasks = findAllTasks();
    const stats = {
      total_users: users.length,
      total_tasks: tasks.length,
      tasks_by_status: {
        pending: tasks.filter(t => t.status === 'pending').length,
        in_progress: tasks.filter(t => t.status === 'in_progress').length,
        completed: tasks.filter(t => t.status === 'completed').length,
      },
      tasks_by_priority: {
        low: tasks.filter(t => t.priority === 'low').length,
        medium: tasks.filter(t => t.priority === 'medium').length,
        high: tasks.filter(t => t.priority === 'high').length,
      },
    };
    return successResponse(res, { stats }, 'Stats fetched');
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllUsers, getUserById, deleteUserHandler, getStats };