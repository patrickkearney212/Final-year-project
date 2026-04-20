const express = require('express');
const ResourceAvailabilityBlockController = require('../controllers/resourceAvailabilityBlockController');

const router = express.Router();

router.get('/', ResourceAvailabilityBlockController.getAll);
router.get('/:id', ResourceAvailabilityBlockController.getById);
router.get('/resource/:resourceId', ResourceAvailabilityBlockController.getByResourceId);
router.get('/resource/:resourceId/active', ResourceAvailabilityBlockController.getActiveBlocksForResource);
router.post('/', ResourceAvailabilityBlockController.create);
router.put('/:id', ResourceAvailabilityBlockController.update);
router.delete('/:id', ResourceAvailabilityBlockController.delete);

module.exports = router;
