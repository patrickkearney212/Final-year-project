const express = require('express');
const NotificationController = require('../controllers/notificationController');

const router = express.Router();

router.get('/', NotificationController.getAll);
router.get('/:id', NotificationController.getById);
router.get('/user/:userId', NotificationController.getByUserId);
router.get('/user/:userId/unread', NotificationController.getUnread);
router.get('/user/:userId/unread-count', NotificationController.getUnreadCount);
router.post('/', NotificationController.create);
router.put('/:id/read', NotificationController.markAsRead);
router.put('/user/:userId/read-all', NotificationController.markAllAsReadForUser);
router.delete('/:id', NotificationController.delete);

module.exports = router;
