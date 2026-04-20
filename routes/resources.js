const express = require('express');
const ResourceController = require('../controllers/resourceController');

const router = express.Router();

router.get('/', ResourceController.getResources);
router.get('/:id', ResourceController.getResourceById);
router.post('/', ResourceController.createResource);
router.put('/:id', ResourceController.updateResource);
router.delete('/:id', ResourceController.deleteResource);

module.exports = router;
