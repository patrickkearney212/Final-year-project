const pool = require('../config/db');

class ResourceAvailabilityBlockModel {
  static async getAllBlocks(limit = 10, offset = 0) {
    const result = await pool.query(
      'SELECT * FROM resource_availability_blocks ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    return result.rows;
  }

  static async getBlockById(id) {
    const result = await pool.query(
      'SELECT * FROM resource_availability_blocks WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async getBlocksByResourceId(resourceId) {
    const result = await pool.query(
      'SELECT * FROM resource_availability_blocks WHERE resource_id = $1 ORDER BY start_date DESC',
      [resourceId]
    );
    return result.rows;
  }

  static async getActiveBlocksForResource(resourceId) {
    const result = await pool.query(
      `SELECT * FROM resource_availability_blocks 
       WHERE resource_id = $1 AND end_date > NOW() 
       ORDER BY start_date ASC`,
      [resourceId]
    );
    return result.rows;
  }

  static async createBlock(resourceId, startDate, endDate, reason, createdBy) {
    const result = await pool.query(
      `INSERT INTO resource_availability_blocks (resource_id, start_date, end_date, reason, created_by)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [resourceId, startDate, endDate, reason, createdBy]
    );
    return result.rows[0];
  }

  static async updateBlock(id, startDate = null, endDate = null, reason = null) {
    let query = 'UPDATE resource_availability_blocks SET ';
    const fields = [];
    const values = [];
    let paramNum = 1;

    if (startDate !== null) {
      fields.push(`start_date = $${paramNum++}`);
      values.push(startDate);
    }
    if (endDate !== null) {
      fields.push(`end_date = $${paramNum++}`);
      values.push(endDate);
    }
    if (reason !== null) {
      fields.push(`reason = $${paramNum++}`);
      values.push(reason);
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    query += fields.join(', ') + ` WHERE id = $${paramNum} RETURNING *`;
    values.push(id);

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async deleteBlock(id) {
    const result = await pool.query(
      'DELETE FROM resource_availability_blocks WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }

  static async getBlockCount() {
    const result = await pool.query('SELECT COUNT(*) FROM resource_availability_blocks');
    return parseInt(result.rows[0].count, 10);
  }

  static async isResourceAvailable(resourceId, startDate, endDate) {
    const result = await pool.query(
      `SELECT 1 FROM resource_availability_blocks 
       WHERE resource_id = $1 AND start_date < $3 AND end_date > $2`,
      [resourceId, startDate, endDate]
    );
    return result.rows.length === 0;
  }
}

module.exports = ResourceAvailabilityBlockModel;
