const { getDb } = require('../config/database');
const bcrypt = require('bcryptjs');

const SALT_ROUNDS = 12;

function createUser({ username, email, password, role = 'user' }) {
  const db = getDb();
  const hashedPassword = bcrypt.hashSync(password, SALT_ROUNDS);
  const stmt = db.prepare(
    'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)'
  );
  const result = stmt.run(username, email, hashedPassword, role);
  return findUserById(result.lastInsertRowid);
}

function findUserById(id) {
  const db = getDb();
  return db.prepare('SELECT id, username, email, role, created_at FROM users WHERE id = ?').get(id);
}

function findUserByEmail(email) {
  const db = getDb();
  return db.prepare('SELECT * FROM users WHERE email = ?').get(email);
}

function findAllUsers() {
  const db = getDb();
  return db.prepare('SELECT id, username, email, role, created_at FROM users ORDER BY created_at DESC').all();
}

function deleteUser(id) {
  const db = getDb();
  const result = db.prepare('DELETE FROM users WHERE id = ?').run(id);
  return result.changes > 0;
}

function comparePassword(plain, hashed) {
  return bcrypt.compareSync(plain, hashed);
}

module.exports = { createUser, findUserById, findUserByEmail, findAllUsers, deleteUser, comparePassword };