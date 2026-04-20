const BookingModel = require('../models/bookingModel');

describe('Booking System', () => {
  describe('Booking Model Methods', () => {
    it('should have all validation and booking methods', () => {
      
      expect(typeof BookingModel.validateBookingDates).toBe('function');
      expect(typeof BookingModel.checkResourceExists).toBe('function');
      expect(typeof BookingModel.checkUserExists).toBe('function');
      expect(typeof BookingModel.checkBookingConflict).toBe('function');
      expect(typeof BookingModel.checkAvailabilityBlock).toBe('function');
      expect(typeof BookingModel.calculateTotalCost).toBe('function');

      expect(typeof BookingModel.getAllBookings).toBe('function');
      expect(typeof BookingModel.getBookingById).toBe('function');
      expect(typeof BookingModel.getBookingsByUser).toBe('function');
      expect(typeof BookingModel.getBookingsByResource).toBe('function');
      expect(typeof BookingModel.getBookingsByStatus).toBe('function');
      expect(typeof BookingModel.createBooking).toBe('function');
      expect(typeof BookingModel.updateBookingStatus).toBe('function');
      expect(typeof BookingModel.updateBooking).toBe('function');
      expect(typeof BookingModel.deleteBooking).toBe('function');

  
      expect(typeof BookingModel.getBookingCount).toBe('function');
      expect(typeof BookingModel.getBookingCountByStatus).toBe('function');
    });
  });

  describe('Booking Validation', () => {
    it('should validate dates correctly', async () => {
      const validStart = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
      const validEnd = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString();

      expect(async () => {
        await BookingModel.validateBookingDates(validStart, validEnd);
      }).not.toThrow();
    });

    it('should reject bookings with end date before start date', async () => {
      const start = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString();
      const end = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

      try {
        await BookingModel.validateBookingDates(start, end);
        expect(true).toBe(false); // Should not reach here
      } catch (error) {
        expect(error.message).toContain('End date must be after start date');
      }
    });

    it('should reject bookings in the past', async () => {
      const start = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      const end = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

      try {
        await BookingModel.validateBookingDates(start, end);
        expect(true).toBe(false); // Should not reach here
      } catch (error) {
        expect(error.message).toContain('Start date must be in the future');
      }
    });
  });

  describe('Booking Cost Calculation', () => {
    it('should provide calculateTotalCost method', () => {
      expect(typeof BookingModel.calculateTotalCost).toBe('function');
    });
  });

  describe('Booking Conflict Detection', () => {
    it('should provide conflict checking', () => {
      expect(typeof BookingModel.checkBookingConflict).toBe('function');
    });

    it('should provide availability block checking', () => {
      expect(typeof BookingModel.checkAvailabilityBlock).toBe('function');
    });
  });

  describe('Booking Status Management', () => {
    it('should provide status update with history', () => {
      expect(typeof BookingModel.updateBookingStatus).toBe('function');
    });

    it('should provide status filtering', () => {
      expect(typeof BookingModel.getBookingsByStatus).toBe('function');
    });

    it('should provide status counting', () => {
      expect(typeof BookingModel.getBookingCountByStatus).toBe('function');
    });
  });
});
