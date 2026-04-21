const express = require('express');
const UserController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const requireAdmin = require('../middleware/requireAdmin');

const router = express.Router();

// Public routes
router.post('/login', UserController.login);
router.post('/', UserController.createUser);

// Authenticated routes
router.get('/:id', authMiddleware, UserController.getUserById);
router.put('/:id', authMiddleware, UserController.updateUser);

// Admin-only routes
router.get('/', authMiddleware, requireAdmin, UserController.getUsers);
router.delete('/:id', authMiddleware, requireAdmin, UserController.deleteUser);

module.exports = router;