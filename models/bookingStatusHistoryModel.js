const pool = require('../config/db');

class BookingStatusHistoryModel {
  static async getAllHistory(limit = 10, offset = 0) {
    const result = await pool.query(
      'SELECT * FROM booking_status_history ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    return result.rows;
  }

  static async getHistoryById(id) {
    const result = await pool.query(
      'SELECT * FROM booking_status_history WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async getHistoryByBookingId(bookingId) {
    const result = await pool.query(
      'SELECT * FROM booking_status_history WHERE booking_id = $1 ORDER BY created_at DESC',
      [bookingId]
    );
    return result.rows;
  }

  static async createStatusChange(bookingId, oldStatus, newStatus, changedBy, reason = null) {
    const result = await pool.query(
      `INSERT INTO booking_status_history (booking_id, old_status, new_status, changed_by, reason)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [bookingId, oldStatus, newStatus, changedBy, reason]
    );
    return result.rows[0];
  }

  static async deleteHistoryByBookingId(bookingId) {
    const result = await pool.query(
      'DELETE FROM booking_status_history WHERE booking_id = $1 RETURNING *',
      [bookingId]
    );
    return result.rows;
  }

  static async getLatestStatusChange(bookingId) {
    const result = await pool.query(
      'SELECT * FROM booking_status_history WHERE booking_id = $1 ORDER BY created_at DESC LIMIT 1',
      [bookingId]
    );
    return result.rows[0];
  }

  static async getHistoryCount() {
    const result = await pool.query('SELECT COUNT(*) FROM booking_status_history');
    return parseInt(result.rows[0].count, 10);
  }
}

module.exports = BookingStatusHistoryModel;
