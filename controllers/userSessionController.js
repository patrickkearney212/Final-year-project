const UserSessionModel = require('../models/userSessionModel');
const logger = require('../utils/logger');

class UserSessionController {
  static async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = 10;
      const offset = (page - 1) * limit;

      const sessions = await UserSessionModel.getAllSessions(limit, offset);
      const total = await UserSessionModel.getSessionCount();

      res.json({
        success: true,
        data: sessions,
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
      const session = await UserSessionModel.getSessionById(id);

      if (!session) {
        return res.status(404).json({ success: false, error: 'Session not found' });
      }

      res.json({ success: true, data: session });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getByUser(req, res) {
    try {
      const { userId } = req.params;
      const sessions = await UserSessionModel.getSessionsByUserId(userId);

      res.json({
        success: true,
        data: sessions,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async create(req, res) {
    try {
      const { userId, token, ipAddress, userAgent, expiresAt } = req.body;

      if (!userId || !token || !expiresAt) {
        return res.status(400).json({
          success: false,
          error: 'userId, token, and expiresAt are required',
        });
      }

      const session = await UserSessionModel.createSession(
        userId,
        token,
        ipAddress,
        userAgent,
        expiresAt
      );

      res.status(201).json({
        success: true,
        data: session,
        message: 'Session created successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async delete(req, res) {
    try {
      const { id } = req.params;
      const session = await UserSessionModel.deleteSession(id);

      if (!session) {
        return res.status(404).json({ success: false, error: 'Session not found' });
      }

      res.json({
        success: true,
        data: session,
        message: 'Session deleted successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async deleteByToken(req, res) {
    try {
      const { token } = req.body;

      if (!token) {
        return res.status(400).json({ success: false, error: 'Token is required' });
      }

      const session = await UserSessionModel.deleteSessionByToken(token);

      if (!session) {
        return res.status(404).json({ success: false, error: 'Session not found' });
      }

      res.json({
        success: true,
        message: 'Session deleted successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async deleteAllForUser(req, res) {
    try {
      const { userId } = req.params;
      const sessions = await UserSessionModel.deleteAllSessionsForUser(userId);

      res.json({
        success: true,
        data: sessions,
        message: `${sessions.length} sessions deleted successfully`,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async cleanupExpired(req, res) {
    try {
      const sessions = await UserSessionModel.deleteExpiredSessions();

      res.json({
        success: true,
        message: `${sessions.length} expired sessions deleted`,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = UserSessionController;
