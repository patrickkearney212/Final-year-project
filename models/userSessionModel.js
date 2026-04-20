const pool = require('../config/db');

class UserSessionModel {
  static async getAllSessions(limit = 10, offset = 0) {
    const result = await pool.query(
      'SELECT * FROM user_sessions ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    return result.rows;
  }

  static async getSessionById(id) {
    const result = await pool.query(
      'SELECT * FROM user_sessions WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async getSessionsByUserId(userId) {
    const result = await pool.query(
      'SELECT * FROM user_sessions WHERE user_id = $1 AND expires_at > NOW() ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  }

  static async getSessionByToken(token) {
    const result = await pool.query(
      'SELECT * FROM user_sessions WHERE token = $1 AND expires_at > NOW()',
      [token]
    );
    return result.rows[0];
  }

  static async createSession(userId, token, ipAddress, userAgent, expiresAt) {
    const result = await pool.query(
      `INSERT INTO user_sessions (user_id, token, ip_address, user_agent, expires_at)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [userId, token, ipAddress, userAgent, expiresAt]
    );
    return result.rows[0];
  }

  static async deleteSession(id) {
    const result = await pool.query(
      'DELETE FROM user_sessions WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }

  static async deleteSessionByToken(token) {
    const result = await pool.query(
      'DELETE FROM user_sessions WHERE token = $1 RETURNING *',
      [token]
    );
    return result.rows[0];
  }

  static async deleteAllSessionsForUser(userId) {
    const result = await pool.query(
      'DELETE FROM user_sessions WHERE user_id = $1 RETURNING *',
      [userId]
    );
    return result.rows;
  }

  static async deleteExpiredSessions() {
    const result = await pool.query(
      'DELETE FROM user_sessions WHERE expires_at <= NOW() RETURNING *'
    );
    return result.rows;
  }

  static async getSessionCount() {
    const result = await pool.query(
      'SELECT COUNT(*) FROM user_sessions WHERE expires_at > NOW()'
    );
    return parseInt(result.rows[0].count, 10);
  }
}

module.exports = UserSessionModel;
