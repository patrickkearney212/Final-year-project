const pool = require('../config/db');

class UserRoleModel {
  static async getRolesByUser(userId) {
    const result = await pool.query(
      `SELECT r.* FROM roles r
       JOIN user_roles ur ON r.id = ur.role_id
       WHERE ur.user_id = $1`,
      [userId]
    );
    return result.rows;
  }

  static async getUsersByRole(roleId) {
    const result = await pool.query(
      `SELECT u.* FROM users u
       JOIN user_roles ur ON u.id = ur.user_id
       WHERE ur.role_id = $1`,
      [roleId]
    );
    return result.rows;
  }

  static async assignRoleToUser(userId, roleId) {
    const result = await pool.query(
      'INSERT INTO user_roles (user_id, role_id) VALUES ($1, $2) RETURNING *',
      [userId, roleId]
    );
    return result.rows[0];
  }

  static async removeRoleFromUser(userId, roleId) {
    const result = await pool.query(
      'DELETE FROM user_roles WHERE user_id = $1 AND role_id = $2 RETURNING *',
      [userId, roleId]
    );
    return result.rows[0];
  }

  static async hasRole(userId, roleId) {
    const result = await pool.query(
      'SELECT 1 FROM user_roles WHERE user_id = $1 AND role_id = $2',
      [userId, roleId]
    );
    return result.rows.length > 0;
  }

  static async removeAllRolesFromUser(userId) {
    const result = await pool.query(
      'DELETE FROM user_roles WHERE user_id = $1 RETURNING *',
      [userId]
    );
    return result.rows;
  }
}

module.exports = UserRoleModel;
