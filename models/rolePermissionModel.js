const pool = require('../config/db');

class RolePermissionModel {
  static async getPermissionsByRole(roleId) {
    const result = await pool.query(
      `SELECT p.* FROM permissions p
       JOIN role_permissions rp ON p.id = rp.permission_id
       WHERE rp.role_id = $1`,
      [roleId]
    );
    return result.rows;
  }

  static async getRolesByPermission(permissionId) {
    const result = await pool.query(
      `SELECT r.* FROM roles r
       JOIN role_permissions rp ON r.id = rp.role_id
       WHERE rp.permission_id = $1`,
      [permissionId]
    );
    return result.rows;
  }

  static async assignPermissionToRole(roleId, permissionId) {
    const result = await pool.query(
      'INSERT INTO role_permissions (role_id, permission_id) VALUES ($1, $2) RETURNING *',
      [roleId, permissionId]
    );
    return result.rows[0];
  }

  static async removePermissionFromRole(roleId, permissionId) {
    const result = await pool.query(
      'DELETE FROM role_permissions WHERE role_id = $1 AND permission_id = $2 RETURNING *',
      [roleId, permissionId]
    );
    return result.rows[0];
  }

  static async hasPermission(roleId, permissionId) {
    const result = await pool.query(
      'SELECT 1 FROM role_permissions WHERE role_id = $1 AND permission_id = $2',
      [roleId, permissionId]
    );
    return result.rows.length > 0;
  }
}

module.exports = RolePermissionModel;
