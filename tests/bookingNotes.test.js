const BookingNoteModel = require('../models/bookingNoteModel');

describe('Booking Note Model', () => {
  it('should be a valid model with required methods', () => {
    expect(typeof BookingNoteModel.getAllNotes).toBe('function');
    expect(typeof BookingNoteModel.getNoteById).toBe('function');
    expect(typeof BookingNoteModel.getNotesByBookingId).toBe('function');
    expect(typeof BookingNoteModel.getPublicNotesByBookingId).toBe('function');
    expect(typeof BookingNoteModel.createNote).toBe('function');
    expect(typeof BookingNoteModel.updateNote).toBe('function');
    expect(typeof BookingNoteModel.deleteNote).toBe('function');
    expect(typeof BookingNoteModel.deleteNotesByBookingId).toBe('function');
    expect(typeof BookingNoteModel.getNoteCount).toBe('function');
  });
});
