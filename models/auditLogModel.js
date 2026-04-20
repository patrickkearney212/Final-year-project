const pool = require('../config/db');

class AuditLogModel {
  static async getAllLogs(limit = 10, offset = 0) {
    const result = await pool.query(
      'SELECT * FROM audit_log ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    return result.rows;
  }

  static async getLogById(id) {
    const result = await pool.query(
      'SELECT * FROM audit_log WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async getLogsByUserId(userId) {
    const result = await pool.query(
      'SELECT * FROM audit_log WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows;
  }

  static async getLogsByEntity(entityType, entityId) {
    const result = await pool.query(
      'SELECT * FROM audit_log WHERE entity_type = $1 AND entity_id = $2 ORDER BY created_at DESC',
      [entityType, entityId]
    );
    return result.rows;
  }

  static async getLogsByEntityType(entityType) {
    const result = await pool.query(
      'SELECT * FROM audit_log WHERE entity_type = $1 ORDER BY created_at DESC',
      [entityType]
    );
    return result.rows;
  }

  static async getLogsByAction(action) {
    const result = await pool.query(
      'SELECT * FROM audit_log WHERE action = $1 ORDER BY created_at DESC',
      [action]
    );
    return result.rows;
  }

  static async createLog(userId, entityType, entityId, action, oldValues = null, newValues = null, ipAddress = null, userAgent = null) {
    const result = await pool.query(
      `INSERT INTO audit_log (user_id, entity_type, entity_id, action, old_values, new_values, ip_address, user_agent)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [userId, entityType, entityId, action, oldValues, newValues, ipAddress, userAgent]
    );
    return result.rows[0];
  }

  static async deleteLogById(id) {
    const result = await pool.query(
      'DELETE FROM audit_log WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }

  static async deleteOldLogs(daysOld = 90) {
    const result = await pool.query(
      'DELETE FROM audit_log WHERE created_at < NOW() - INTERVAL \'$1 days\' RETURNING *',
      [daysOld]
    );
    return result.rows;
  }

  static async getLogCount() {
    const result = await pool.query('SELECT COUNT(*) FROM audit_log');
    return parseInt(result.rows[0].count, 10);
  }

  static async getLogsInDateRange(startDate, endDate) {
    const result = await pool.query(
      'SELECT * FROM audit_log WHERE created_at BETWEEN $1 AND $2 ORDER BY created_at DESC',
      [startDate, endDate]
    );
    return result.rows;
  }
}

module.exports = AuditLogModel;
