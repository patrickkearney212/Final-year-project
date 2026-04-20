const BookingModel = require('../models/bookingModel');
const UserModel = require('../models/userModel');
const ResourceModel = require('../models/resourceModel');

describe('Booking Model', () => {

  const futureDate = (daysFromNow) => {
    const d = new Date();
    d.setDate(d.getDate() + daysFromNow);
    return d.toISOString().split('T')[0];
  };

  let createdBookingId;
  let testUserId;
  let testResourceId;

  beforeAll(async () => {
   
    const uniqueEmail = `testuser${Date.now()}@test.com`;
    const user = await UserModel.createUser('Test User', uniqueEmail, 'hash123');
    testUserId = user.id;

    const resource = await ResourceModel.createResource(
      'Test Resource',
      'Test Description',
      'Test Location',
      testUserId,
      'available'
    );
    testResourceId = resource.id;
  });

  it('should create a new booking', async () => {
    const startDate = futureDate(5);
    const endDate = futureDate(10);
    const booking = await BookingModel.createBooking(testResourceId, testUserId, startDate, endDate, 'pending');
    createdBookingId = booking.id;
    expect(booking).toHaveProperty('id');
    expect(booking.resource_id).toBe(testResourceId);
    expect(booking.user_id).toBe(testUserId);
  });

  it('should fetch all bookings', async () => {
    const bookings = await BookingModel.getAllBookings();
    expect(Array.isArray(bookings)).toBe(true);
  });

  it('should fetch booking by ID', async () => {
    if (!createdBookingId) return;
    const booking = await BookingModel.getBookingById(createdBookingId);
    expect(booking).toBeDefined();
  });

  it('should update booking status', async () => {
    if (!createdBookingId) return;
    const booking = await BookingModel.updateBookingStatus(createdBookingId, 'confirmed', testUserId);
    expect(booking.status).toBe('confirmed');
  });

  it('should delete booking', async () => {
    if (!createdBookingId) return;
    const success = await BookingModel.deleteBooking(createdBookingId);
    expect(success).toBe(true);
  });
});
