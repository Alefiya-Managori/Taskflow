const { errorResponse } = require('../utils/response');

function errorHandler(err, req, res, next) {
  console.error(`[ERROR] ${err.stack}`);

  if (err.name === 'ValidationError') {
    return errorResponse(res, 'Validation failed', 422, err.errors);
  }

  if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
    return errorResponse(res, 'A record with that value already exists.', 409);
  }

  return errorResponse(res, err.message || 'Internal server error', err.status || 500);
}

function notFoundHandler(req, res) {
  return errorResponse(res, `Route ${req.method} ${req.originalUrl} not found.`, 404);
}

module.exports = { errorHandler, notFoundHandler };