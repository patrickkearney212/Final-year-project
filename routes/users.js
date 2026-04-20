const express = require('express');
const UserController = require('../controllers/userController');

const router = express.Router();

router.post('/login', UserController.login);
router.get('/', UserController.getUsers);
router.get('/:id', UserController.getUserById);
router.post('/', UserController.createUser);
router.put('/:id', UserController.updateUser);
router.delete('/:id', UserController.deleteUser);

module.exports = router;
