const pool = require('../config/db');

class RoleModel {
  static async getAllRoles() {
    try {
      const result = await pool.query(
        'SELECT id, name, description, permissions, created_at FROM roles ORDER BY name'
      );
      return result.rows;
    } catch (error) {
      throw new Error(`Error fetching roles: ${error.message}`);
    }
  }

  static async getRoleById(id) {
    try {
      const result = await pool.query(
        'SELECT id, name, description, permissions, created_at FROM roles WHERE id = $1',
        [id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error fetching role: ${error.message}`);
    }
  }

  static async getRoleByName(name) {
    try {
      const result = await pool.query(
        'SELECT id, name, description, permissions, created_at FROM roles WHERE name = $1',
        [name]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error fetching role by name: ${error.message}`);
    }
  }

  static async createRole(name, description, permissions = []) {
    try {
      const result = await pool.query(
        'INSERT INTO roles (name, description, permissions) VALUES ($1, $2, $3) RETURNING id, name, description, permissions, created_at',
        [name, description, JSON.stringify(permissions)]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error creating role: ${error.message}`);
    }
  }

  static async updateRole(id, name, description, permissions) {
    try {
      const result = await pool.query(
        'UPDATE roles SET name = $1, description = $2, permissions = $3 WHERE id = $4 RETURNING id, name, description, permissions, created_at',
        [name, description, JSON.stringify(permissions), id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error updating role: ${error.message}`);
    }
  }

  static async deleteRole(id) {
    try {
      const result = await pool.query('DELETE FROM roles WHERE id = $1 RETURNING id', [id]);
      return result.rowCount > 0;
    } catch (error) {
      throw new Error(`Error deleting role: ${error.message}`);
    }
  }
}

module.exports = RoleModel;
