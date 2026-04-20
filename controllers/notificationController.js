const NotificationModel = require('../models/notificationModel');
const logger = require('../utils/logger');

class NotificationController {
  static async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = 10;
      const offset = (page - 1) * limit;

      const notifications = await NotificationModel.getAllNotifications(limit, offset);
      const total = await NotificationModel.getNotificationCount();

      res.json({
        success: true,
        data: notifications,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getById(req, res) {
    try {
      const { id } = req.params;
      const notification = await NotificationModel.getNotificationById(id);

      if (!notification) {
        return res.status(404).json({ success: false, error: 'Notification not found' });
      }

      res.json({ success: true, data: notification });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getByUserId(req, res) {
    try {
      const { userId } = req.params;
      const page = parseInt(req.query.page) || 1;
      const limit = 20;
      const offset = (page - 1) * limit;

      const notifications = await NotificationModel.getNotificationsByUserId(userId, limit, offset);

      res.json({
        success: true,
        data: notifications,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getUnread(req, res) {
    try {
      const { userId } = req.params;
      const notifications = await NotificationModel.getUnreadNotificationsByUserId(userId);

      res.json({
        success: true,
        data: notifications,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async create(req, res) {
    try {
      const { userId, type, title, message, relatedEntityType, relatedEntityId } = req.body;

      if (!userId || !type || !title || !message) {
        return res.status(400).json({
          success: false,
          error: 'userId, type, title, and message are required',
        });
      }

      const notification = await NotificationModel.createNotification(
        userId,
        type,
        title,
        message,
        relatedEntityType,
        relatedEntityId
      );

      res.status(201).json({
        success: true,
        data: notification,
        message: 'Notification created successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async markAsRead(req, res) {
    try {
      const { id } = req.params;
      const notification = await NotificationModel.markAsRead(id);

      if (!notification) {
        return res.status(404).json({ success: false, error: 'Notification not found' });
      }

      res.json({
        success: true,
        data: notification,
        message: 'Notification marked as read',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async markAllAsReadForUser(req, res) {
    try {
      const { userId } = req.params;
      const notifications = await NotificationModel.markAllAsReadForUser(userId);

      res.json({
        success: true,
        message: `${notifications.length} notifications marked as read`,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async delete(req, res) {
    try {
      const { id } = req.params;
      const notification = await NotificationModel.deleteNotification(id);

      if (!notification) {
        return res.status(404).json({ success: false, error: 'Notification not found' });
      }

      res.json({
        success: true,
        data: notification,
        message: 'Notification deleted successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getUnreadCount(req, res) {
    try {
      const { userId } = req.params;
      const count = await NotificationModel.getUnreadCount(userId);

      res.json({
        success: true,
        data: { unreadCount: count },
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = NotificationController;
