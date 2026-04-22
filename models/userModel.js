const pool = require('../config/db');

class UserModel {
  static async getAllUsers(limit = 10, offset = 0) {
    try {
      const result = await pool.query(
        'SELECT id, name, email, created_at FROM users LIMIT $1 OFFSET $2',
        [limit, offset]
      );
      return result.rows;
    } catch (error) {
      throw new Error(`Error fetching users: ${error.message}`);
    }
  }

static async getRoleByName(roleName) {
  try {
    const result = await pool.query(
      'SELECT id, name FROM roles WHERE LOWER(name) = LOWER($1)',
      [roleName]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Error fetching role: ${error.message}`);
  }
}

static async assignRoleToUser(userId, roleId) {
  try {
    console.log("INSERTING USER ROLE:", { userId, roleId });

    const result = await pool.query(
      'INSERT INTO user_roles (user_id, role_id) VALUES ($1, $2) RETURNING *',
      [userId, roleId]
    );

    console.log("USER ROLE INSERT RESULT:", result.rows[0]);
    return true;
  } catch (error) {
    console.log("ASSIGN ROLE ERROR:", error.message);
    throw new Error(`Error assigning role to user: ${error.message}`);
  }
}

  static async getUserById(id) {
    try {
      const result = await pool.query(
        'SELECT id, name, email, created_at FROM users WHERE id = $1',
        [id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error fetching user: ${error.message}`);
    }
  }

  static async getUserByEmail(email) {
    try {
      const result = await pool.query(
        'SELECT id, name, email, password_hash, created_at FROM users WHERE email = $1',
        [email]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error fetching user by email: ${error.message}`);
    }
  }

  static async getUserRoles(userId) {
    try {
      const result = await pool.query(
        'SELECT r.id, r.name FROM roles r INNER JOIN user_roles ur ON r.id = ur.role_id WHERE ur.user_id = $1',
        [userId]
      );
      return result.rows;
    } catch (error) {
      throw new Error(`Error fetching user roles: ${error.message}`);
    }
  }

  static async createUser(name, email, passwordHash) {
    try {
      const result = await pool.query(
        'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email, created_at',
        [name, email, passwordHash]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error creating user: ${error.message}`);
    }
  }

  static async updateUser(id, name, email) {
    try {
      const result = await pool.query(
        'UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING id, name, email, created_at',
        [name, email, id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error updating user: ${error.message}`);
    }
  }

  static async deleteUser(id) {
    try {
      const result = await pool.query(
        'DELETE FROM users WHERE id = $1 RETURNING id',
        [id]
      );
      return result.rowCount > 0;
    } catch (error) {
      throw new Error(`Error deleting user: ${error.message}`);
    }
  }

  static async getUserCount() {
    try {
      const result = await pool.query('SELECT COUNT(*) as count FROM users');
      return parseInt(result.rows[0].count, 10);
    } catch (error) {
      throw new Error(`Error counting users: ${error.message}`);
    }
  }
}

module.exports = UserModel;
