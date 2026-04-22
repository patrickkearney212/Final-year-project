const BookingModel = require('../models/bookingModel');
const AuditLogModel = require('../models/auditLogModel');
const NotificationModel = require('../models/notificationModel');
const logger = require('../utils/logger');

class BookingController {
  static async getBookings(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const offset = (page - 1) * limit;
      const status = req.query.status;

      let bookings;
      let total;

      if (status) {
        bookings = await BookingModel.getBookingsByStatus(status, limit, offset);
        total = await BookingModel.getBookingCountByStatus(status);
      } else {
        bookings = await BookingModel.getAllBookings(limit, offset);
        total = await BookingModel.getBookingCount();
      }

      res.json({
        success: true,
        data: bookings,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      logger.error(`Error fetching bookings: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getBookingById(req, res) {
    try {
      const { id } = req.params;
      const booking = await BookingModel.getBookingById(id);

      if (!booking) {
        return res.status(404).json({ success: false, error: 'Booking not found' });
      }

      res.json({ success: true, data: booking });
    } catch (error) {
      logger.error(`Error fetching booking: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getUserBookings(req, res) {
    try {
      const requestedUserId = parseInt(req.params.userId, 10);
      const loggedInUserId = req.user.id;
      const roles = req.user?.roles || [];
      const isAdmin = Array.isArray(roles) && roles.map(r => String(r).toLowerCase()).includes('admin');

      if (!isAdmin && requestedUserId !== loggedInUserId) {
        return res.status(403).json({
          success: false,
          error: 'Access denied',
        });
      }

      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const offset = (page - 1) * limit;

      const bookings = await BookingModel.getBookingsByUser(requestedUserId, limit, offset);

      res.json({
        success: true,
        data: bookings,
        pagination: { page, limit },
      });
    } catch (error) {
      logger.error(`Error fetching user bookings: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getResourceBookings(req, res) {
    try {
      const { resourceId } = req.params;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const offset = (page - 1) * limit;

      const bookings = await BookingModel.getBookingsByResource(resourceId, limit, offset);

      res.json({
        success: true,
        data: bookings,
        pagination: { page, limit },
      });
    } catch (error) {
      logger.error(`Error fetching resource bookings: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async createBooking(req, res) {
    try {
      const { resourceId, startDate, endDate } = req.body;
      const userId = req.user.id;
     const roles = req.user?.roles || [];

const normalizedRoles = Array.isArray(roles)
  ? roles.map(r => String(r).toLowerCase())
  : [];

const autoApprove =
  normalizedRoles.includes('postgrad') ||
  normalizedRoles.includes('researcher') ||
  normalizedRoles.includes('admin');

const status = autoApprove ? 'confirmed' : 'pending';
      const ipAddress = req.ip || null;

      if (!resourceId || !startDate || !endDate) {
        return res.status(400).json({
          success: false,
          error: 'resourceId, startDate, and endDate are required',
        });
      }

      if (isNaN(new Date(startDate).getTime()) || isNaN(new Date(endDate).getTime())) {
        return res.status(400).json({
          success: false,
          error: 'Invalid date format. Use ISO 8601 format (YYYY-MM-DDTHH:mm:ss)',
        });
      }

      logger.info(`Attempting to create booking for resource ${resourceId} by user ${userId}`);

      const booking = await BookingModel.createBooking(resourceId, userId, startDate, endDate, status);

      await AuditLogModel.createLog(
        userId,
        'booking',
        booking.id,
        'create',
        null,
        booking,
        ipAddress
      );

      await NotificationModel.createNotification(
        userId,
        'booking',
        'Booking Created',
        `Your booking for resource ${resourceId} has been created with status: ${status}`,
        'booking',
        booking.id
      );

      logger.info(`Booking created successfully: ${booking.id}`);

      res.status(201).json({
        success: true,
        data: booking,
        message: 'Booking created successfully',
      });
    } catch (error) {
      logger.error(`Error creating booking: ${error.message}`);

      if (error.message.includes('does not exist') || error.message.includes('not found')) {
        return res.status(404).json({ success: false, error: error.message });
      }

      if (error.message.includes('already booked') || error.message.includes('not available')) {
        return res.status(409).json({ success: false, error: error.message });
      }

      if (error.message.includes('must be') || error.message.includes('future')) {
        return res.status(400).json({ success: false, error: error.message });
      }

      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async updateBookingStatus(req, res) {
    try {
      const { id } = req.params;
      const { status, reason } = req.body;
      const ipAddress = req.ip || null;
      const userId = req.user.id;

      if (!status) {
        return res.status(400).json({
          success: false,
          error: 'status is required',
        });
      }

      const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          error: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
        });
      }

      logger.info(`Admin user ${userId} updating booking ${id} status to ${status}`);

      const bookingBefore = await BookingModel.getBookingById(id);

      if (!bookingBefore) {
        return res.status(404).json({ success: false, error: 'Booking not found' });
      }

      const updatedBooking = await BookingModel.updateBookingStatus(id, status, userId, reason);

      await AuditLogModel.createLog(
        userId,
        'booking',
        updatedBooking.id,
        'update_status',
        { status: bookingBefore.status },
        { status },
        ipAddress
      );

      if (updatedBooking.user_id) {
        const messages = {
          confirmed: 'Your booking has been confirmed',
          cancelled: 'Your booking has been cancelled',
          completed: 'Your booking is now completed',
        };

        const message = messages[status] || `Your booking status has been updated to ${status}`;

        await NotificationModel.createNotification(
          updatedBooking.user_id,
          'booking_status_updated',
          'Booking Status Updated',
          message,
          'booking',
          updatedBooking.id
        );
      }

      logger.info(`Booking ${id} status updated to ${status}`);

      res.json({
        success: true,
        data: updatedBooking,
        message: 'Booking status updated successfully',
      });
    } catch (error) {
      logger.error(`Error updating booking: ${error.message}`);

      if (error.message.includes('not found')) {
        return res.status(404).json({ success: false, error: error.message });
      }

      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async updateBooking(req, res) {
    try {
      const { id } = req.params;
      const updates = req.body;

      const booking = await BookingModel.updateBooking(id, updates);

      if (!booking) {
        return res.status(404).json({ success: false, error: 'Booking not found' });
      }

      res.json({
        success: true,
        data: booking,
        message: 'Booking updated successfully',
      });
    } catch (error) {
      logger.error(`Error updating booking: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async deleteBooking(req, res) {
    try {
      const { id } = req.params;
      const ipAddress = req.ip || null;
      const userId = req.user.id;

      const booking = await BookingModel.getBookingById(id);

      if (!booking) {
        return res.status(404).json({ success: false, error: 'Booking not found' });
      }

      const success = await BookingModel.deleteBooking(id);

      if (!success) {
        return res.status(404).json({ success: false, error: 'Booking not found' });
      }

      await AuditLogModel.createLog(
        userId,
        'booking',
        booking.id,
        'delete',
        booking,
        null,
        ipAddress
      );

      if (booking.user_id) {
        await NotificationModel.createNotification(
          booking.user_id,
          'booking_deleted',
          'Booking Deleted',
          `Your booking has been deleted`,
          'booking',
          booking.id
        );
      }

      logger.info(`Booking ${id} deleted successfully`);

      res.json({
        success: true,
        message: 'Booking deleted successfully',
      });
    } catch (error) {
      logger.error(`Error deleting booking: ${error.message}`);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  static async checkAvailability(req, res) {
  try {
    const { resourceId, startDate, endDate } = req.query;

    if (!resourceId || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        error: 'resourceId, startDate, and endDate query parameters are required',
      });
    }

    const resource = await BookingModel.checkResourceExists(resourceId);

    if (!resource) {
      return res.status(404).json({
        success: false,
        error: 'Resource not found',
      });
    }

    const hasBlock = await BookingModel.checkAvailabilityBlock(resourceId, startDate, endDate);

    const overlappingCount = await BookingModel.countOverlappingBookings(
      resourceId,
      startDate,
      endDate
    );

    const capacity = parseInt(resource.capacity, 10) || 1;
    const remainingCapacity = Math.max(capacity - overlappingCount, 0);

    const isAvailable = !hasBlock && remainingCapacity > 0;

    res.json({
      success: true,
      data: {
        available: isAvailable,
        hasBlock,
        totalCapacity: capacity,
        bookedCount: overlappingCount,
        remainingCapacity,
      },
    });

  } catch (error) {
    logger.error(`Error checking availability: ${error.message}`);
    res.status(500).json({ success: false, error: error.message });
  }
}
}

module.exports = BookingController;