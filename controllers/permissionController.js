const PermissionModel = require('../models/permissionModel');
const logger = require('../utils/logger');

class PermissionController {
  static async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = 10;
      const offset = (page - 1) * limit;

      const permissions = await PermissionModel.getAllPermissions(limit, offset);
      const total = await PermissionModel.getPermissionCount();

      res.json({
        success: true,
        data: permissions,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getById(req, res) {
    try {
      const { id } = req.params;
      const permission = await PermissionModel.getPermissionById(id);

      if (!permission) {
        return res.status(404).json({ success: false, error: 'Permission not found' });
      }

      res.json({ success: true, data: permission });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async create(req, res) {
    try {
      const { name, description } = req.body;

      if (!name) {
        return res.status(400).json({ success: false, error: 'Permission name is required' });
      }

      const permission = await PermissionModel.createPermission(name, description);

      res.status(201).json({
        success: true,
        data: permission,
        message: 'Permission created successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async update(req, res) {
    try {
      const { id } = req.params;
      const { name, description } = req.body;

      const permission = await PermissionModel.updatePermission(id, name, description);

      if (!permission) {
        return res.status(404).json({ success: false, error: 'Permission not found' });
      }

      res.json({
        success: true,
        data: permission,
        message: 'Permission updated successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async delete(req, res) {
    try {
      const { id } = req.params;
      const permission = await PermissionModel.deletePermission(id);

      if (!permission) {
        return res.status(404).json({ success: false, error: 'Permission not found' });
      }

      res.json({
        success: true,
        data: permission,
        message: 'Permission deleted successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = PermissionController;
