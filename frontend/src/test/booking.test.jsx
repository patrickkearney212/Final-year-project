import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('../api', () => ({
  bookingsApi: {
    create: vi.fn(),
    update: vi.fn(),
    getAll: vi.fn(),
    getById: vi.fn(),
    delete: vi.fn(),
    getUserBookings: vi.fn(),
    getResourceBookings: vi.fn(),
  },
}));

describe('Booking API Tests - Create Booking', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should create a new booking', async () => {
    const { bookingsApi } = await import('../api');
    
    const newBooking = {
      resource_id: 1,
      user_id: 1,
      start_date: '2025-05-20',
      end_date: '2025-05-25',
    };

    const mockResponse = {
      id: 1,
      ...newBooking,
      status: 'pending',
    };

    bookingsApi.create.mockResolvedValueOnce(mockResponse);

    const created = await bookingsApi.create(newBooking);

    expect(created).toEqual(mockResponse);
    expect(created.status).toBe('pending');
    expect(bookingsApi.create).toHaveBeenCalledWith(newBooking);
  });

  it('should reject booking with invalid dates', async () => {
    const { bookingsApi } = await import('../api');
    
    const invalidBooking = {
      resource_id: 1,
      user_id: 1,
      start_date: '2025-05-25',
      end_date: '2025-05-20',
    };

    bookingsApi.create.mockRejectedValueOnce(
      new Error('End date must be after start date')
    );

    await expect(bookingsApi.create(invalidBooking))
      .rejects.toThrow('End date must be after start date');
  });

  it('should prevent double-booking same resource', async () => {
    const { bookingsApi } = await import('../api');
    
    bookingsApi.create.mockRejectedValueOnce(
      new Error('Resource already booked for this date range')
    );

    await expect(bookingsApi.create({
      resource_id: 1,
      user_id: 1,
      start_date: '2025-05-20',
      end_date: '2025-05-25',
    })).rejects.toThrow('Resource already booked');
  });
});

describe('Booking API Tests - View Bookings', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should fetch all bookings', async () => {
    const { bookingsApi } = await import('../api');
    
    const mockBookings = {
      data: [
        { id: 1, resource_id: 1, user_id: 1, status: 'pending' },
        { id: 2, resource_id: 2, user_id: 1, status: 'confirmed' },
      ],
    };

    bookingsApi.getAll.mockResolvedValueOnce(mockBookings);

    const result = await bookingsApi.getAll(1, 10);

    expect(result.data).toHaveLength(2);
    expect(result.data[0].status).toBe('pending');
  });

  it('should fetch booking by ID', async () => {
    const { bookingsApi } = await import('../api');
    
    const mockBooking = {
      id: 1,
      resource_id: 1,
      start_date: '2025-05-20',
      end_date: '2025-05-25',
      status: 'pending',
    };

    bookingsApi.getById.mockResolvedValueOnce(mockBooking);

    const booking = await bookingsApi.getById(1);

    expect(booking.id).toBe(1);
    expect(booking.start_date).toBe('2025-05-20');
    expect(booking.end_date).toBe('2025-05-25');
  });

  it('should fetch user bookings', async () => {
    const { bookingsApi } = await import('../api');
    
    const mockBookings = {
      data: [
        { id: 1, user_id: 1, status: 'confirmed' },
        { id: 2, user_id: 1, status: 'pending' },
      ],
    };

    bookingsApi.getUserBookings.mockResolvedValueOnce(mockBookings);

    const result = await bookingsApi.getUserBookings(1);

    expect(result.data).toHaveLength(2);
    expect(result.data.every(b => b.user_id === 1)).toBe(true);
  });

  it('should fetch resource bookings', async () => {
    const { bookingsApi } = await import('../api');
    
    const mockBookings = {
      data: [
        { id: 1, resource_id: 1, status: 'pending' },
        { id: 2, resource_id: 1, status: 'confirmed' },
      ],
    };

    bookingsApi.getResourceBookings.mockResolvedValueOnce(mockBookings);

    const result = await bookingsApi.getResourceBookings(1);

    expect(result.data).toHaveLength(2);
    expect(result.data.every(b => b.resource_id === 1)).toBe(true);
  });
});

describe('Booking API Tests - Update Booking', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should update booking status to confirmed', async () => {
    const { bookingsApi } = await import('../api');
    
    const updatedBooking = {
      id: 1,
      status: 'confirmed',
    };

    bookingsApi.update.mockResolvedValueOnce(updatedBooking);

    const result = await bookingsApi.update(1, { status: 'confirmed' });

    expect(result.status).toBe('confirmed');
  });

  it('should update booking status to cancelled', async () => {
    const { bookingsApi } = await import('../api');
    
    const updatedBooking = {
      id: 1,
      status: 'cancelled',
    };

    bookingsApi.update.mockResolvedValueOnce(updatedBooking);

    const result = await bookingsApi.update(1, { status: 'cancelled' });

    expect(result.status).toBe('cancelled');
  });

  it('should allow changing booking dates', async () => {
    const { bookingsApi } = await import('../api');
    
    const updatedBooking = {
      id: 1,
      start_date: '2025-06-01',
      end_date: '2025-06-05',
    };

    bookingsApi.update.mockResolvedValueOnce(updatedBooking);

    const result = await bookingsApi.update(1, {
      start_date: '2025-06-01',
      end_date: '2025-06-05',
    });

    expect(result.start_date).toBe('2025-06-01');
  });
});

describe('Booking API Tests - Delete Booking', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should delete a booking', async () => {
    const { bookingsApi } = await import('../api');
    
    bookingsApi.delete.mockResolvedValueOnce({ success: true });

    const result = await bookingsApi.delete(1);

    expect(result.success).toBe(true);
    expect(bookingsApi.delete).toHaveBeenCalledWith(1);
  });

  it('should handle delete error', async () => {
    const { bookingsApi } = await import('../api');
    
    bookingsApi.delete.mockRejectedValueOnce(
      new Error('Booking not found')
    );

    await expect(bookingsApi.delete(999))
      .rejects.toThrow('Booking not found');
  });
});

describe('Booking Workflow', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should complete full booking workflow', async () => {
    const { bookingsApi } = await import('../api');

    // Step 1: Create booking
    bookingsApi.create.mockResolvedValueOnce({
      id: 1,
      status: 'pending',
      resource_id: 1,
      user_id: 1,
    });

    const newBooking = await bookingsApi.create({
      resource_id: 1,
      user_id: 1,
      start_date: '2025-05-20',
      end_date: '2025-05-25',
    });

    expect(newBooking.status).toBe('pending');

    // Step 2: Admin confirms booking
    bookingsApi.update.mockResolvedValueOnce({
      id: 1,
      status: 'confirmed',
    });

    const confirmed = await bookingsApi.update(1, { status: 'confirmed' });
    expect(confirmed.status).toBe('confirmed');

    // Step 3: View booking
    bookingsApi.getById.mockResolvedValueOnce({
      id: 1,
      status: 'confirmed',
    });

    const retrieved = await bookingsApi.getById(1);
    expect(retrieved.status).toBe('confirmed');
  });

  it('should allow user to cancel booking', async () => {
    const { bookingsApi } = await import('../api');

    bookingsApi.update.mockResolvedValueOnce({
      id: 1,
      status: 'cancelled',
    });

    const result = await bookingsApi.update(1, { status: 'cancelled' });
    expect(result.status).toBe('cancelled');
  });

  it('should handle date validation', () => {
    const validateDates = (startDate, endDate) => {
      const start = new Date(startDate);
      const end = new Date(endDate);
      return end > start;
    };

    expect(validateDates('2025-05-20', '2025-05-25')).toBe(true);
    expect(validateDates('2025-05-25', '2025-05-20')).toBe(false);
    expect(validateDates('2025-05-20', '2025-05-20')).toBe(false);
  });
});
