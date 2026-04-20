const express = require('express');
const AuditLogController = require('../controllers/auditLogController');

const router = express.Router();

router.get('/', AuditLogController.getAll);
router.get('/:id', AuditLogController.getById);
router.get('/user/:userId', AuditLogController.getByUserId);
router.get('/entity/:entityType/:entityId', AuditLogController.getByEntity);
router.get('/entity-type/:entityType', AuditLogController.getByEntityType);
router.get('/action/:action', AuditLogController.getByAction);
router.post('/', AuditLogController.create);
router.get('/date-range', AuditLogController.getByDateRange);
router.delete('/:id', AuditLogController.delete);
router.post('/cleanup/old', AuditLogController.cleanupOld);

module.exports = router;
