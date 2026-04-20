const ResourceAvailabilityBlockModel = require('../models/resourceAvailabilityBlockModel');
const logger = require('../utils/logger');

class ResourceAvailabilityBlockController {
  static async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = 10;
      const offset = (page - 1) * limit;

      const blocks = await ResourceAvailabilityBlockModel.getAllBlocks(limit, offset);
      const total = await ResourceAvailabilityBlockModel.getBlockCount();

      res.json({
        success: true,
        data: blocks,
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
      const block = await ResourceAvailabilityBlockModel.getBlockById(id);

      if (!block) {
        return res.status(404).json({ success: false, error: 'Availability block not found' });
      }

      res.json({ success: true, data: block });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getByResourceId(req, res) {
    try {
      const { resourceId } = req.params;
      const blocks = await ResourceAvailabilityBlockModel.getBlocksByResourceId(resourceId);

      res.json({
        success: true,
        data: blocks,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getActiveBlocksForResource(req, res) {
    try {
      const { resourceId } = req.params;
      const blocks = await ResourceAvailabilityBlockModel.getActiveBlocksForResource(resourceId);

      res.json({
        success: true,
        data: blocks,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async create(req, res) {
    try {
      const { resourceId, startDate, endDate, reason, createdBy } = req.body;

      if (!resourceId || !startDate || !endDate) {
        return res.status(400).json({
          success: false,
          error: 'resourceId, startDate, and endDate are required',
        });
      }

      if (new Date(endDate) <= new Date(startDate)) {
        return res.status(400).json({
          success: false,
          error: 'endDate must be after startDate',
        });
      }

      const block = await ResourceAvailabilityBlockModel.createBlock(
        resourceId,
        startDate,
        endDate,
        reason,
        createdBy
      );

      res.status(201).json({
        success: true,
        data: block,
        message: 'Availability block created successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async update(req, res) {
    try {
      const { id } = req.params;
      const { startDate, endDate, reason } = req.body;

      if (endDate && startDate && new Date(endDate) <= new Date(startDate)) {
        return res.status(400).json({
          success: false,
          error: 'endDate must be after startDate',
        });
      }

      const block = await ResourceAvailabilityBlockModel.updateBlock(id, startDate, endDate, reason);

      if (!block) {
        return res.status(404).json({ success: false, error: 'Availability block not found' });
      }

      res.json({
        success: true,
        data: block,
        message: 'Availability block updated successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async delete(req, res) {
    try {
      const { id } = req.params;
      const block = await ResourceAvailabilityBlockModel.deleteBlock(id);

      if (!block) {
        return res.status(404).json({ success: false, error: 'Availability block not found' });
      }

      res.json({
        success: true,
        data: block,
        message: 'Availability block deleted successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = ResourceAvailabilityBlockController;
