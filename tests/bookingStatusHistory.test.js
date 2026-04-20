const BookingStatusHistoryModel = require('../models/bookingStatusHistoryModel');

describe('Booking Status History Model', () => {
  it('should be a valid model with required methods', () => {
    expect(typeof BookingStatusHistoryModel.getAllHistory).toBe('function');
    expect(typeof BookingStatusHistoryModel.getHistoryById).toBe('function');
    expect(typeof BookingStatusHistoryModel.getHistoryByBookingId).toBe('function');
    expect(typeof BookingStatusHistoryModel.createStatusChange).toBe('function');
    expect(typeof BookingStatusHistoryModel.deleteHistoryByBookingId).toBe('function');
    expect(typeof BookingStatusHistoryModel.getLatestStatusChange).toBe('function');
    expect(typeof BookingStatusHistoryModel.getHistoryCount).toBe('function');
  });
});
