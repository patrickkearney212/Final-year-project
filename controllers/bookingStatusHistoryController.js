const BookingStatusHistoryModel = require('../models/bookingStatusHistoryModel');
const logger = require('../utils/logger');

class BookingStatusHistoryController {
  static async getAll(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = 10;
      const offset = (page - 1) * limit;

      const history = await BookingStatusHistoryModel.getAllHistory(limit, offset);
      const total = await BookingStatusHistoryModel.getHistoryCount();

      res.json({
        success: true,
        data: history,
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
      const history = await BookingStatusHistoryModel.getHistoryById(id);

      if (!history) {
        return res.status(404).json({ success: false, error: 'Status history not found' });
      }

      res.json({ success: true, data: history });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getByBookingId(req, res) {
    try {
      const { bookingId } = req.params;
      const history = await BookingStatusHistoryModel.getHistoryByBookingId(bookingId);

      res.json({
        success: true,
        data: history,
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async create(req, res) {
    try {
      const { bookingId, oldStatus, newStatus, changedBy, reason } = req.body;

      if (!bookingId || !newStatus) {
        return res.status(400).json({
          success: false,
          error: 'bookingId and newStatus are required',
        });
      }

      const statusChange = await BookingStatusHistoryModel.createStatusChange(
        bookingId,
        oldStatus,
        newStatus,
        changedBy,
        reason
      );

      res.status(201).json({
        success: true,
        data: statusChange,
        message: 'Status change recorded successfully',
      });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getLatestChange(req, res) {
    try {
      const { bookingId } = req.params;
      const change = await BookingStatusHistoryModel.getLatestStatusChange(bookingId);

      if (!change) {
        return res.status(404).json({ success: false, error: 'No status history found for this booking' });
      }

      res.json({ success: true, data: change });
    } catch (error) {
      logger.error(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = BookingStatusHistoryController;
