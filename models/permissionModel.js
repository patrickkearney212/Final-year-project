const pool = require('../config/db');

class PermissionModel {
  static async getAllPermissions(limit = 10, offset = 0) {
    const result = await pool.query(
      'SELECT * FROM permissions ORDER BY name LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    return result.rows;
  }

  static async getPermissionById(id) {
    const result = await pool.query(
      'SELECT * FROM permissions WHERE id = $1',
      [id]
    );
    return result.rows[0];
  }

  static async getPermissionByName(name) {
    const result = await pool.query(
      'SELECT * FROM permissions WHERE name = $1',
      [name]
    );
    return result.rows[0];
  }

  static async createPermission(name, description = null) {
    const result = await pool.query(
      'INSERT INTO permissions (name, description) VALUES ($1, $2) RETURNING *',
      [name, description]
    );
    return result.rows[0];
  }

  static async updatePermission(id, name = null, description = null) {
    let query = 'UPDATE permissions SET ';
    const fields = [];
    const values = [];
    let paramNum = 1;

    if (name !== null) {
      fields.push(`name = $${paramNum++}`);
      values.push(name);
    }
    if (description !== null) {
      fields.push(`description = $${paramNum++}`);
      values.push(description);
    }

    if (fields.length === 0) return null;

    query += fields.join(', ') + ` WHERE id = $${paramNum} RETURNING *`;
    values.push(id);

    const result = await pool.query(query, values);
    return result.rows[0];
  }

  static async deletePermission(id) {
    const result = await pool.query(
      'DELETE FROM permissions WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0];
  }

  static async getPermissionCount() {
    const result = await pool.query('SELECT COUNT(*) FROM permissions');
    return parseInt(result.rows[0].count, 10);
  }
}

module.exports = PermissionModel;
