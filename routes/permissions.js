const express = require('express');
const PermissionController = require('../controllers/permissionController');

const router = express.Router();

router.get('/', PermissionController.getAll);
router.get('/:id', PermissionController.getById);
router.post('/', PermissionController.create);
router.put('/:id', PermissionController.update);
router.delete('/:id', PermissionController.delete);

module.exports = router;
