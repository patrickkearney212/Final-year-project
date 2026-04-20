const NotificationModel = require('../models/notificationModel');

describe('Notification Model', () => {
  it('should be a valid model with required methods', () => {
    expect(typeof NotificationModel.getAllNotifications).toBe('function');
    expect(typeof NotificationModel.getNotificationById).toBe('function');
    expect(typeof NotificationModel.getNotificationsByUserId).toBe('function');
    expect(typeof NotificationModel.getUnreadNotificationsByUserId).toBe('function');
    expect(typeof NotificationModel.createNotification).toBe('function');
    expect(typeof NotificationModel.markAsRead).toBe('function');
    expect(typeof NotificationModel.markAllAsReadForUser).toBe('function');
    expect(typeof NotificationModel.deleteNotification).toBe('function');
    expect(typeof NotificationModel.deleteNotificationsByUserId).toBe('function');
    expect(typeof NotificationModel.deleteOldNotifications).toBe('function');
    expect(typeof NotificationModel.getUnreadCount).toBe('function');
    expect(typeof NotificationModel.getNotificationCount).toBe('function');
  });
});
