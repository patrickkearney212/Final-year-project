const ResourceModel = require('../models/resourceModel');
const logger = require('../utils/logger');

class ResourceController {
  static async getResources(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const offset = (page - 1) * limit;

      const resources = await ResourceModel.getAllResources(limit, offset);
      const total = await ResourceModel.getResourceCount();

      res.json({
        success: true,
        data: resources,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      logger.error(`Error fetching resources: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getResourceById(req, res) {
    try {
      const resource = await ResourceModel.getResourceById(req.params.id);
      if (!resource) {
        return res.status(404).json({ success: false, error: 'Resource not found' });
      }
      res.json({ success: true, data: resource });
    } catch (error) {
      logger.error(`Error fetching resource: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async createResource(req, res) {
  try {
    const { name, description, location, ownerId, status, documentation, capacity } = req.body;
    const resource = await ResourceModel.createResource(
      name,
      description,
      location,
      ownerId,
      status,
      documentation,
      capacity || 1
    );
    res.status(201).json({ success: true, data: resource, message: 'Resource created successfully' });
  } catch (error) {
    logger.error(`Error creating resource: ${error.message}`);
    res.status(500).json({ success: false, error: error.message });
  }
}

 static async updateResource(req, res) {
  try {
    const { name, description, location, status, documentation, capacity } = req.body;
    const resource = await ResourceModel.updateResource(
      req.params.id,
      name,
      description,
      location,
      status,
      documentation,
      capacity || 1
    );
    if (!resource) {
      return res.status(404).json({ success: false, error: 'Resource not found' });
    }
    res.json({ success: true, data: resource, message: 'Resource updated successfully' });
  } catch (error) {
    logger.error(`Error updating resource: ${error.message}`);
    res.status(500).json({ success: false, error: error.message });
  }
}

  static async deleteResource(req, res) {
    try {
      const success = await ResourceModel.deleteResource(req.params.id);
      if (!success) {
        return res.status(404).json({ success: false, error: 'Resource not found' });
      }
      res.json({ success: true, message: 'Resource deleted successfully' });
    } catch (error) {
      logger.error(`Error deleting resource: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = ResourceController;
