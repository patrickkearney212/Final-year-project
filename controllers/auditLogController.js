const AuditLogModel = require('../models/auditLogModel');
const logger = require('../utils/logger');

class AuditLogController {
  static async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = 10;
      const offset = (page - 1) * limit;

      const logs = await AuditLogModel.getAllLogs(limit, offset);
      const total = await AuditLogModel.getLogCount();

      res.json({
        success: true,
        data: logs,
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
      const log = await AuditLogModel.getLogById(id);

      if (!log) {
        return res.status(404).json({ success: false, error: 'Audit log not found' });
      }

      res.json({ success: true, data: log });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getByUserId(req, res) {
    try {
      const { userId } = req.params;
      const logs = await AuditLogModel.getLogsByUserId(userId);

      res.json({
        success: true,
        data: logs,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getByEntity(req, res) {
    try {
      const { entityType, entityId } = req.params;
      const logs = await AuditLogModel.getLogsByEntity(entityType, entityId);

      res.json({
        success: true,
        data: logs,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getByEntityType(req, res) {
    try {
      const { entityType } = req.params;
      const logs = await AuditLogModel.getLogsByEntityType(entityType);

      res.json({
        success: true,
        data: logs,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getByAction(req, res) {
    try {
      const { action } = req.params;
      const logs = await AuditLogModel.getLogsByAction(action);

      res.json({
        success: true,
        data: logs,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async create(req, res) {
    try {
      const { userId, entityType, entityId, action, oldValues, newValues, ipAddress, userAgent } = req.body;

      if (!entityType || !entityId || !action) {
        return res.status(400).json({
          success: false,
          error: 'entityType, entityId, and action are required',
        });
      }

      const log = await AuditLogModel.createLog(
        userId,
        entityType,
        entityId,
        action,
        oldValues,
        newValues,
        ipAddress,
        userAgent
      );

      res.status(201).json({
        success: true,
        data: log,
        message: 'Audit log created successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getByDateRange(req, res) {
    try {
      const { startDate, endDate } = req.query;

      if (!startDate || !endDate) {
        return res.status(400).json({
          success: false,
          error: 'startDate and endDate query parameters are required',
        });
      }

      const logs = await AuditLogModel.getLogsInDateRange(startDate, endDate);

      res.json({
        success: true,
        data: logs,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async delete(req, res) {
    try {
      const { id } = req.params;
      const log = await AuditLogModel.deleteLogById(id);

      if (!log) {
        return res.status(404).json({ success: false, error: 'Audit log not found' });
      }

      res.json({
        success: true,
        data: log,
        message: 'Audit log deleted successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async cleanupOld(req, res) {
    try {
      const daysOld = parseInt(req.query.daysOld) || 90;
      const logs = await AuditLogModel.deleteOldLogs(daysOld);

      res.json({
        success: true,
        message: `${logs.length} logs older than ${daysOld} days deleted`,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = AuditLogController;
