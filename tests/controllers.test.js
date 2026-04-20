const PermissionController = require('../controllers/permissionController');
const UserSessionController = require('../controllers/userSessionController');
const ResourceAvailabilityBlockController = require('../controllers/resourceAvailabilityBlockController');
const BookingStatusHistoryController = require('../controllers/bookingStatusHistoryController');
const BookingNoteController = require('../controllers/bookingNoteController');
const NotificationController = require('../controllers/notificationController');
const AuditLogController = require('../controllers/auditLogController');

describe('Controllers', () => {
  describe('Permission Controller', () => {
    it('should have all required methods', () => {
      expect(typeof PermissionController.getAll).toBe('function');
      expect(typeof PermissionController.getById).toBe('function');
      expect(typeof PermissionController.create).toBe('function');
      expect(typeof PermissionController.update).toBe('function');
      expect(typeof PermissionController.delete).toBe('function');
    });
  });

  describe('User Session Controller', () => {
    it('should have all required methods', () => {
      expect(typeof UserSessionController.getAll).toBe('function');
      expect(typeof UserSessionController.getById).toBe('function');
      expect(typeof UserSessionController.getByUser).toBe('function');
      expect(typeof UserSessionController.create).toBe('function');
      expect(typeof UserSessionController.delete).toBe('function');
      expect(typeof UserSessionController.deleteByToken).toBe('function');
      expect(typeof UserSessionController.deleteAllForUser).toBe('function');
      expect(typeof UserSessionController.cleanupExpired).toBe('function');
    });
  });

  describe('Resource Availability Block Controller', () => {
    it('should have all required methods', () => {
      expect(typeof ResourceAvailabilityBlockController.getAll).toBe('function');
      expect(typeof ResourceAvailabilityBlockController.getById).toBe('function');
      expect(typeof ResourceAvailabilityBlockController.getByResourceId).toBe('function');
      expect(typeof ResourceAvailabilityBlockController.getActiveBlocksForResource).toBe('function');
      expect(typeof ResourceAvailabilityBlockController.create).toBe('function');
      expect(typeof ResourceAvailabilityBlockController.update).toBe('function');
      expect(typeof ResourceAvailabilityBlockController.delete).toBe('function');
    });
  });

  describe('Booking Status History Controller', () => {
    it('should have all required methods', () => {
      expect(typeof BookingStatusHistoryController.getAll).toBe('function');
      expect(typeof BookingStatusHistoryController.getById).toBe('function');
      expect(typeof BookingStatusHistoryController.getByBookingId).toBe('function');
      expect(typeof BookingStatusHistoryController.create).toBe('function');
      expect(typeof BookingStatusHistoryController.getLatestChange).toBe('function');
    });
  });

  describe('Booking Note Controller', () => {
    it('should have all required methods', () => {
      expect(typeof BookingNoteController.getAll).toBe('function');
      expect(typeof BookingNoteController.getById).toBe('function');
      expect(typeof BookingNoteController.getByBookingId).toBe('function');
      expect(typeof BookingNoteController.getPublicByBookingId).toBe('function');
      expect(typeof BookingNoteController.create).toBe('function');
      expect(typeof BookingNoteController.update).toBe('function');
      expect(typeof BookingNoteController.delete).toBe('function');
    });
  });

  describe('Notification Controller', () => {
    it('should have all required methods', () => {
      expect(typeof NotificationController.getAll).toBe('function');
      expect(typeof NotificationController.getById).toBe('function');
      expect(typeof NotificationController.getByUserId).toBe('function');
      expect(typeof NotificationController.getUnread).toBe('function');
      expect(typeof NotificationController.create).toBe('function');
      expect(typeof NotificationController.markAsRead).toBe('function');
      expect(typeof NotificationController.markAllAsReadForUser).toBe('function');
      expect(typeof NotificationController.delete).toBe('function');
      expect(typeof NotificationController.getUnreadCount).toBe('function');
    });
  });

  describe('Audit Log Controller', () => {
    it('should have all required methods', () => {
      expect(typeof AuditLogController.getAll).toBe('function');
      expect(typeof AuditLogController.getById).toBe('function');
      expect(typeof AuditLogController.getByUserId).toBe('function');
      expect(typeof AuditLogController.getByEntity).toBe('function');
      expect(typeof AuditLogController.getByEntityType).toBe('function');
      expect(typeof AuditLogController.getByAction).toBe('function');
      expect(typeof AuditLogController.create).toBe('function');
      expect(typeof AuditLogController.getByDateRange).toBe('function');
      expect(typeof AuditLogController.delete).toBe('function');
      expect(typeof AuditLogController.cleanupOld).toBe('function');
    });
  });
});
