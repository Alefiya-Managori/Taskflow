const { createUser, findUserByEmail, findUserById, comparePassword } = require('../models/userModel');
const { generateToken } = require('../utils/jwt');
const { successResponse, errorResponse } = require('../utils/response');

async function register(req, res, next) {
  try {
    const { username, email, password, role } = req.body;

    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return errorResponse(res, 'Email already registered.', 409);
    }

    const user = createUser({ username, email, password, role });
    const token = generateToken({ id: user.id, role: user.role });

    return successResponse(res, { user, token }, 'User registered successfully', 201);
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    const user = findUserByEmail(email);
    if (!user) {
      return errorResponse(res, 'Invalid email or password.', 401);
    }

    const isValid = comparePassword(password, user.password);
    if (!isValid) {
      return errorResponse(res, 'Invalid email or password.', 401);
    }

    const token = generateToken({ id: user.id, role: user.role });
    const { password: _, ...safeUser } = user;

    return successResponse(res, { user: safeUser, token }, 'Login successful');
  } catch (err) {
    next(err);
  }
}

async function getProfile(req, res, next) {
  try {
    return successResponse(res, { user: req.user }, 'Profile fetched');
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login, getProfile };