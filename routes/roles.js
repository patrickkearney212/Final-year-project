const express = require('express');
const RoleController = require('../controllers/roleController');

const router = express.Router();

router.get('/', RoleController.getRoles);
router.get('/:id', RoleController.getRoleById);
router.post('/', RoleController.createRole);
router.put('/:id', RoleController.updateRole);
router.delete('/:id', RoleController.deleteRole);

module.exports = router;
