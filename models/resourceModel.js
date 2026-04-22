const pool = require('../config/db');

class ResourceModel {
  static async getAllResources(limit = 10, offset = 0) {
    try {
      const result = await pool.query(
        'SELECT id, name, description, status, location, documentation, capacity, owner_id, created_at FROM resources LIMIT $1 OFFSET $2',
        [limit, offset]
      );
      return result.rows;
    } catch (error) {
      throw new Error(`Error fetching resources: ${error.message}`);
    }
  }

  static async getResourceById(id) {
    try {
      const result = await pool.query(
        'SELECT id, name, description, status, location, documentation, capacity, owner_id, created_at FROM resources WHERE id = $1',
        [id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error fetching resource: ${error.message}`);
    }
  }

  static async getResourcesByStatus(status, limit = 10, offset = 0) {
    try {
      const result = await pool.query(
        'SELECT id, name, description, status, location, documentation, capacity, owner_id, created_at FROM resources WHERE status = $1 LIMIT $2 OFFSET $3',
        [status, limit, offset]
      );
      return result.rows;
    } catch (error) {
      throw new Error(`Error fetching resources by status: ${error.message}`);
    }
  }

  static async createResource(name, description, location, ownerId, status = 'available', documentation = null, capacity = 1) {
    try {
      const result = await pool.query(
        'INSERT INTO resources (name, description, status, location, documentation, capacity, owner_id) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id, name, description, status, location, documentation, capacity, owner_id, created_at',
        [name, description, status, location, documentation, capacity, ownerId]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error creating resource: ${error.message}`);
    }
  }

  static async updateResource(id, name, description, location, status, documentation, capacity) {
    try {
      const result = await pool.query(
        'UPDATE resources SET name = $1, description = $2, location = $3, status = $4, documentation = $5, capacity = $6 WHERE id = $7 RETURNING id, name, description, status, location, documentation, capacity, owner_id, created_at',
        [name, description, location, status, documentation, capacity, id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error updating resource: ${error.message}`);
    }
  }

  static async deleteResource(id) {
    try {
      const result = await pool.query('DELETE FROM resources WHERE id = $1 RETURNING id', [id]);
      return result.rowCount > 0;
    } catch (error) {
      throw new Error(`Error deleting resource: ${error.message}`);
    }
  }

  static async getResourceCount() {
    try {
      const result = await pool.query('SELECT COUNT(*) as count FROM resources');
      return parseInt(result.rows[0].count, 10);
    } catch (error) {
      throw new Error(`Error counting resources: ${error.message}`);
    }
  }
}

module.exports = ResourceModel;