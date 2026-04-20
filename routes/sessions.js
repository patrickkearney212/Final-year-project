const express = require('express');
const UserSessionController = require('../controllers/userSessionController');

const router = express.Router();

router.get('/', UserSessionController.getAll);
router.get('/:id', UserSessionController.getById);
router.get('/users/:userId', UserSessionController.getByUser);
router.post('/', UserSessionController.create);
router.delete('/:id', UserSessionController.delete);
router.post('/revoke/token', UserSessionController.deleteByToken);
router.delete('/users/:userId/sessions', UserSessionController.deleteAllForUser);
router.post('/cleanup/expired', UserSessionController.cleanupExpired);

module.exports = router;
