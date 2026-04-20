const pool = require('../config/db');

class BookingNoteModel {
  static async getAllNotes(limit = 10, offset = 0) {
    const result = await pool.query(
      'SELECT * FROM booking_notes ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    return result.rows;
  }

  static async getNoteById(id) {
    const result = await pool.query(
      'SELECT * FROM booking_notes WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async getNotesByBookingId(bookingId) {
    const result = await pool.query(
      'SELECT * FROM booking_notes WHERE booking_id = $1 ORDER BY created_at DESC',
      [bookingId]
    );
    return result.rows;
  }

  static async getPublicNotesByBookingId(bookingId) {
    const result = await pool.query(
      'SELECT * FROM booking_notes WHERE booking_id = $1 AND is_internal = false ORDER BY created_at DESC',
      [bookingId]
    );
    return result.rows;
  }

  static async createNote(bookingId, userId, note, isInternal = false) {
    const result = await pool.query(
      `INSERT INTO booking_notes (booking_id, user_id, note, is_internal)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [bookingId, userId, note, isInternal]
    );
    return result.rows[0];
  }

  static async updateNote(id, note) {
    const result = await pool.query(
      'UPDATE booking_notes SET note = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [note, id]
    );
    return result.rows[0];
  }

  static async deleteNote(id) {
    const result = await pool.query(
      'DELETE FROM booking_notes WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }

  static async deleteNotesByBookingId(bookingId) {
    const result = await pool.query(
      'DELETE FROM booking_notes WHERE booking_id = $1 RETURNING *',
      [bookingId]
    );
    return result.rows;
  }

  static async getNoteCount() {
    const result = await pool.query('SELECT COUNT(*) FROM booking_notes');
    return parseInt(result.rows[0].count, 10);
  }
}

module.exports = BookingNoteModel;
