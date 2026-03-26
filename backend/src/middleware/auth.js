const { verifyToken } = require('../utils/jwt');
const { errorResponse } = require('../utils/response');
const { getDb } = require('../config/database');

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return errorResponse(res, 'Access denied. No token provided.', 401);
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = verifyToken(token);
    const db = getDb();
    const user = db.prepare('SELECT id, username, email, role FROM users WHERE id = ?').get(decoded.id);

    if (!user) {
      return errorResponse(res, 'User not found.', 401);
    }

    req.user = user;
    next();
  } catch (err) {
    return errorResponse(res, 'Invalid or expired token.', 401);
  }
}

function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return errorResponse(res, 'Not authenticated.', 401);
    }
    if (!roles.includes(req.user.role)) {
      return errorResponse(res, 'Forbidden. Insufficient permissions.', 403);
    }
    next();
  };
}

module.exports = { authenticate, authorize };