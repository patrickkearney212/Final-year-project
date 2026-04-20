const pool = require('../config/db');

class NotificationModel {
  static async getAllNotifications(limit = 10, offset = 0) {
    const result = await pool.query(
      'SELECT * FROM notifications ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    return result.rows;
  }

  static async getNotificationById(id) {
    const result = await pool.query(
      'SELECT * FROM notifications WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async getNotificationsByUserId(userId, limit = 20, offset = 0) {
    const result = await pool.query(
      'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
      [userId, limit, offset]
    );
    return result.rows;
  }

  static async getUnreadNotificationsByUserId(userId) {
    const result = await pool.query(
      'SELECT * FROM notifications WHERE user_id = $1 AND is_read = false ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  }

  static async createNotification(userId, type, title, message, relatedEntityType = null, relatedEntityId = null) {
    const result = await pool.query(
      `INSERT INTO notifications (user_id, type, title, message, related_entity_type, related_entity_id)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [userId, type, title, message, relatedEntityType, relatedEntityId]
    );
    return result.rows[0];
  }

  static async markAsRead(id) {
    const result = await pool.query(
      'UPDATE notifications SET is_read = true, read_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }

  static async markAllAsReadForUser(userId) {
    const result = await pool.query(
      'UPDATE notifications SET is_read = true, read_at = CURRENT_TIMESTAMP WHERE user_id = $1 AND is_read = false RETURNING *',
      [userId]
    );
    return result.rows;
  }

  static async deleteNotification(id) {
    const result = await pool.query(
      'DELETE FROM notifications WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }

  static async deleteNotificationsByUserId(userId) {
    const result = await pool.query(
      'DELETE FROM notifications WHERE user_id = $1 RETURNING *',
      [userId]
    );
    return result.rows;
  }

  static async deleteOldNotifications(daysOld = 30) {
    const result = await pool.query(
      'DELETE FROM notifications WHERE created_at < NOW() - INTERVAL \'$1 days\' RETURNING *',
      [daysOld]
    );
    return result.rows;
  }

  static async getUnreadCount(userId) {
    const result = await pool.query(
      'SELECT COUNT(*) FROM notifications WHERE user_id = $1 AND is_read = false',
      [userId]
    );
    return parseInt(result.rows[0].count, 10);
  }

  static async getNotificationCount() {
    const result = await pool.query('SELECT COUNT(*) FROM notifications');
    return parseInt(result.rows[0].count, 10);
  }
}

module.exports = NotificationModel;
