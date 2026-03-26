const { getDb } = require('../config/database');

function createTask({ title, description, status = 'pending', priority = 'medium', user_id }) {
  const db = getDb();
  const stmt = db.prepare(
    'INSERT INTO tasks (title, description, status, priority, user_id) VALUES (?, ?, ?, ?, ?)'
  );
  const result = stmt.run(title, description || null, status, priority, user_id);
  return findTaskById(result.lastInsertRowid);
}

function findTaskById(id) {
  const db = getDb();
  return db.prepare(`
    SELECT t.*, u.username as owner_username
    FROM tasks t
    JOIN users u ON t.user_id = u.id
    WHERE t.id = ?
  `).get(id);
}

function findTasksByUser(user_id, filters = {}) {
  const db = getDb();
  let query = `
    SELECT t.*, u.username as owner_username
    FROM tasks t
    JOIN users u ON t.user_id = u.id
    WHERE t.user_id = ?
  `;
  const params = [user_id];

  if (filters.status) { query += ' AND t.status = ?'; params.push(filters.status); }
  if (filters.priority) { query += ' AND t.priority = ?'; params.push(filters.priority); }

  query += ' ORDER BY t.created_at DESC';
  return db.prepare(query).all(...params);
}

function findAllTasks(filters = {}) {
  const db = getDb();
  let query = `
    SELECT t.*, u.username as owner_username
    FROM tasks t
    JOIN users u ON t.user_id = u.id
    WHERE 1=1
  `;
  const params = [];

  if (filters.status) { query += ' AND t.status = ?'; params.push(filters.status); }
  if (filters.priority) { query += ' AND t.priority = ?'; params.push(filters.priority); }
  if (filters.user_id) { query += ' AND t.user_id = ?'; params.push(filters.user_id); }

  query += ' ORDER BY t.created_at DESC';
  return db.prepare(query).all(...params);
}

function updateTask(id, updates) {
  const db = getDb();
  const allowed = ['title', 'description', 'status', 'priority'];
  const fields = Object.keys(updates).filter(k => allowed.includes(k));
  if (fields.length === 0) return findTaskById(id);

  const setClause = fields.map(f => `${f} = ?`).join(', ');
  const values = fields.map(f => updates[f]);

  db.prepare(`UPDATE tasks SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`)
    .run(...values, id);

  return findTaskById(id);
}

function deleteTask(id) {
  const db = getDb();
  const result = db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  return result.changes > 0;
}

module.exports = { createTask, findTaskById, findTasksByUser, findAllTasks, updateTask, deleteTask };