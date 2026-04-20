const RoleModel = require('../models/roleModel');
const logger = require('../utils/logger');

class RoleController {
  static async getRoles(req, res) {
    try {
      const roles = await RoleModel.getAllRoles();
      res.json({ success: true, data: roles });
    } catch (error) {
      logger.error(`Error fetching roles: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getRoleById(req, res) {
    try {
      const role = await RoleModel.getRoleById(req.params.id);
      if (!role) {
        return res.status(404).json({ success: false, error: 'Role not found' });
      }
      res.json({ success: true, data: role });
    } catch (error) {
      logger.error(`Error fetching role: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async createRole(req, res) {
    try {
      const { name, description, permissions } = req.body;
      const role = await RoleModel.createRole(name, description, permissions || []);
      res.status(201).json({ success: true, data: role, message: 'Role created successfully' });
    } catch (error) {
      logger.error(`Error creating role: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async updateRole(req, res) {
    try {
      const { name, description, permissions } = req.body;
      const role = await RoleModel.updateRole(req.params.id, name, description, permissions);
      if (!role) {
        return res.status(404).json({ success: false, error: 'Role not found' });
      }
      res.json({ success: true, data: role, message: 'Role updated successfully' });
    } catch (error) {
      logger.error(`Error updating role: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async deleteRole(req, res) {
    try {
      const success = await RoleModel.deleteRole(req.params.id);
      if (!success) {
        return res.status(404).json({ success: false, error: 'Role not found' });
      }
      res.json({ success: true, message: 'Role deleted successfully' });
    } catch (error) {
      logger.error(`Error deleting role: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = RoleController;
