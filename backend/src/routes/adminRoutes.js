const express = require('express');
const router = express.Router();
const { getAllUsers, getUserById, deleteUserHandler, getStats } = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/auth');

router.use(authenticate, authorize('admin'));

router.get('/users', getAllUsers);
router.get('/users/:id', getUserById);
router.delete('/users/:id', deleteUserHandler);
router.get('/stats', getStats);

module.exports = router;