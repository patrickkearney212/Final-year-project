const UserModel = require('../models/userModel');
const logger = require('../utils/logger');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class UserController {
  static async getUsers(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const offset = (page - 1) * limit;

      const users = await UserModel.getAllUsers(limit, offset);
      const total = await UserModel.getUserCount();

      res.json({
        success: true,
        data: users,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      logger.error(`Error fetching users: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getUserById(req, res) {
    try {
      const user = await UserModel.getUserById(req.params.id);
      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }
      res.json({ success: true, data: user });
    } catch (error) {
      logger.error(`Error fetching user: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async createUser(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, and password are required'
      });
    }

    let roleName;
    const normalizedEmail = String(email).toLowerCase().trim();

    if (normalizedEmail.endsWith('@postgrad.ul.ie')) {
      roleName = 'postgrad';
    } else if (normalizedEmail.endsWith('@researcher.ul.ie')) {
      roleName = 'researcher';
    } else if (normalizedEmail.endsWith('@ul.ie')) {
      roleName = 'undergrad';
    } else {
      return res.status(400).json({
        success: false,
        error: 'Please use a valid university email address'
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await UserModel.createUser(name, normalizedEmail, passwordHash);
    const role = await UserModel.getRoleByName(roleName);

    if (!role) {
      return res.status(500).json({
        success: false,
        error: `Role '${roleName}' not found in database`
      });
    }

    await UserModel.assignRoleToUser(user.id, role.id);

    res.status(201).json({
      success: true,
      data: {
        ...user,
        role: roleName
      },
      message: 'User created successfully'
    });
  } catch (error) {
    logger.error(`Error creating user: ${error.message}`);

    if (
      error.message.includes('duplicate key value violates unique constraint') &&
      error.message.includes('users_email_key')
    ) {
      return res.status(409).json({
        success: false,
        error: 'An account with this email already exists'
      });
    }

    res.status(500).json({ success: false, error: error.message });
  }
}

  static async login(req, res) {
    try {
      const { email, password } = req.body;

      // Validate input
      if (!email || !password) {
        return res.status(400).json({ success: false, error: 'Email and password are required' });
      }

      // Find user by email
      const user = await UserModel.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ success: false, error: 'Invalid email or password' });
      }

      // Verify password
      const passwordMatch = await bcrypt.compare(password, user.password_hash);
      if (!passwordMatch) {
        return res.status(401).json({ success: false, error: 'Invalid email or password' });
      }

      // Get user roles
      const roles = await UserModel.getUserRoles(user.id);
      const roleNames = roles.map(r => r.name);

      // Generate JWT token
      const token = jwt.sign(
        { id: user.id, email: user.email, name: user.name, roles: roleNames },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: process.env.JWT_EXPIRY || '86400s' }
      );

      res.json({
        success: true,
        data: { id: user.id, email: user.email, name: user.name, roles: roleNames },
        token,
        message: 'Login successful',
      });
    } catch (error) {
      logger.error(`Error logging in: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

 static async updateUser(req, res) {
  try {
    const requestedUserId = parseInt(req.params.id, 10);
    const loggedInUserId = req.user.id;
    const roles = req.user?.roles || [];
    const isAdmin = Array.isArray(roles) && roles.map(r => String(r).toLowerCase()).includes('admin');

    if (!isAdmin && requestedUserId !== loggedInUserId) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
      });
    }

    const { name, email, role } = req.body;

    const user = await UserModel.updateUser(
      req.params.id,
      name,
      email,
      isAdmin ? role : undefined
    );

    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.json({ success: true, data: user, message: 'User updated successfully' });
  } catch (error) {
    logger.error(`Error updating user: ${error.message}`);
    res.status(500).json({ success: false, error: error.message });
  }
}

  static async deleteUser(req, res) {
    try {
      const success = await UserModel.deleteUser(req.params.id);
      if (!success) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }
      res.json({ success: true, message: 'User deleted successfully' });
    } catch (error) {
      logger.error(`Error deleting user: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = UserController;
