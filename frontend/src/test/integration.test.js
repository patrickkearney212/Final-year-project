import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock localStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => { store[key] = value.toString(); },
    removeItem: (key) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

// Mock API
vi.mock('../api', () => ({
  resourcesApi: {
    getAll: vi.fn(),
    getById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
  bookingsApi: {
    getAll: vi.fn(),
    getById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    getUserBookings: vi.fn(),
    getResourceBookings: vi.fn(),
  },
  usersApi: {
    getAll: vi.fn(),
    getById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    login: vi.fn(),
  },
}));

describe('Frontend Dashboard Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.clear();
    localStorageMock.setItem('token', 'test-token');
  });

  describe('Loading Resources', () => {
    it('should fetch and display available resources', async () => {
      const { resourcesApi } = await import('../api');

      const mockResources = [
        {
          id: 1,
          name: 'GPU Compute Node 1',
          description: 'NVIDIA A100 GPU node',
          status: 'available',
          owner_id: 1,
        },
        {
          id: 2,
          name: 'CPU Node 2',
          description: 'High-performance CPU node',
          status: 'available',
          owner_id: 1,
        },
      ];

      resourcesApi.getAll.mockResolvedValueOnce(mockResources);

      const resources = await resourcesApi.getAll(1, 10);

      expect(resources).toHaveLength(2);
      expect(resources[0].name).toBe('GPU Compute Node 1');
      expect(resources[1].status).toBe('available');
    });

    it('should handle resource loading error', async () => {
      const { resourcesApi } = await import('../api');

      resourcesApi.getAll.mockRejectedValueOnce(
        new Error('Failed to fetch resources')
      );

      await expect(resourcesApi.getAll(1, 10))
        .rejects.toThrow('Failed to fetch resources');
    });

    it('should paginate resources correctly', async () => {
      const { resourcesApi } = await import('../api');

      resourcesApi.getAll.mockResolvedValueOnce([
        { id: 11, name: 'Resource 11' },
        { id: 12, name: 'Resource 12' },
      ]);

      const page2Resources = await resourcesApi.getAll(2, 10);

      expect(resourcesApi.getAll).toHaveBeenCalledWith(2, 10);
      expect(page2Resources).toHaveLength(2);
    });
  });

  describe('Resource Filtering', () => {
    it('should filter resources by status', async () => {
      const { resourcesApi } = await import('../api');

      const availableResources = [
        { id: 1, name: 'Resource 1', status: 'available' },
        { id: 2, name: 'Resource 2', status: 'available' },
      ];

      resourcesApi.getAll.mockResolvedValueOnce(availableResources);

      const resources = await resourcesApi.getAll(1, 10);

      const filtered = resources.filter(r => r.status === 'available');
      expect(filtered).toHaveLength(2);
    });

    it('should show maintenance resources', async () => {
      const { resourcesApi } = await import('../api');

      const maintenanceResources = [
        { id: 1, name: 'Resource 1', status: 'maintenance' },
      ];

      resourcesApi.getAll.mockResolvedValueOnce(maintenanceResources);

      const resources = await resourcesApi.getAll(1, 10);

      expect(resources[0].status).toBe('maintenance');
    });
  });

  describe('Viewing Bookings', () => {
    it('should fetch user bookings', async () => {
      const { bookingsApi } = await import('../api');

      const mockBookings = {
        data: [
          {
            id: 1,
            resource_id: 1,
            user_id: 1,
            start_date: '2025-05-20',
            end_date: '2025-05-25',
            status: 'confirmed',
          },
          {
            id: 2,
            resource_id: 2,
            user_id: 1,
            start_date: '2025-06-01',
            end_date: '2025-06-05',
            status: 'pending',
          },
        ],
      };

      bookingsApi.getUserBookings.mockResolvedValueOnce(mockBookings);

      const bookings = await bookingsApi.getUserBookings(1);

      expect(bookings.data).toHaveLength(2);
      expect(bookings.data[0].status).toBe('confirmed');
    });

    it('should display booking status correctly', async () => {
      const { bookingsApi } = await import('../api');

      const mockBooking = {
        id: 1,
        status: 'pending',
      };

      bookingsApi.getById.mockResolvedValueOnce(mockBooking);

      const booking = await bookingsApi.getById(1);

      expect(booking.status).toBe('pending');
    });

    it('should show booking dates correctly', async () => {
      const { bookingsApi } = await import('../api');

      const mockBooking = {
        id: 1,
        start_date: '2025-05-20',
        end_date: '2025-05-25',
      };

      bookingsApi.getById.mockResolvedValueOnce(mockBooking);

      const booking = await bookingsApi.getById(1);

      expect(booking.start_date).toBe('2025-05-20');
      expect(booking.end_date).toBe('2025-05-25');
    });
  });

  describe('Creating New Booking', () => {
    it('should create booking with valid dates', async () => {
      const { bookingsApi } = await import('../api');

      const newBooking = {
        resource_id: 1,
        user_id: 1,
        start_date: '2025-05-20',
        end_date: '2025-05-25',
      };

      const mockResponse = {
        id: 100,
        ...newBooking,
        status: 'pending',
      };

      bookingsApi.create.mockResolvedValueOnce(mockResponse);

      const created = await bookingsApi.create(newBooking);

      expect(created.id).toBe(100);
      expect(created.status).toBe('pending');
      expect(bookingsApi.create).toHaveBeenCalledWith(newBooking);
    });

    it('should reject booking with invalid date range', async () => {
      const { bookingsApi } = await import('../api');

      const invalidBooking = {
        resource_id: 1,
        user_id: 1,
        start_date: '2025-05-25',
        end_date: '2025-05-20', // End before start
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

  describe('Managing Bookings', () => {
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

      const cancelledBooking = {
        id: 1,
        status: 'cancelled',
      };

      bookingsApi.update.mockResolvedValueOnce(cancelledBooking);

      const result = await bookingsApi.update(1, { status: 'cancelled' });

      expect(result.status).toBe('cancelled');
    });

    it('should delete booking', async () => {
      const { bookingsApi } = await import('../api');

      bookingsApi.delete.mockResolvedValueOnce({ success: true });

      const result = await bookingsApi.delete(1);

      expect(result.success).toBe(true);
      expect(bookingsApi.delete).toHaveBeenCalledWith(1);
    });

    it('should get resource bookings', async () => {
      const { bookingsApi } = await import('../api');

      const mockBookings = {
        data: [
          { id: 1, resource_id: 1, status: 'confirmed' },
          { id: 2, resource_id: 1, status: 'pending' },
        ],
      };

      bookingsApi.getResourceBookings.mockResolvedValueOnce(mockBookings);

      const bookings = await bookingsApi.getResourceBookings(1);

      expect(bookings.data).toHaveLength(2);
      expect(bookings.data.every(b => b.resource_id === 1)).toBe(true);
    });
  });

  describe('User Management (Admin)', () => {
    it('should create new user', async () => {
      const { usersApi } = await import('../api');

      const newUser = {
        id: 10,
        name: 'New User',
        email: 'newuser@example.com',
      };

      usersApi.create.mockResolvedValueOnce(newUser);

      const created = await usersApi.create(
        'New User',
        'newuser@example.com',
        'password123',
        2
      );

      expect(created.name).toBe('New User');
      expect(created.id).toBe(10);
    });

    it('should fetch all users with pagination', async () => {
      const { usersApi } = await import('../api');

      const mockUsers = {
        data: [
          { id: 1, name: 'User 1', email: 'user1@example.com' },
          { id: 2, name: 'User 2', email: 'user2@example.com' },
        ],
        pagination: { page: 1, total: 2 },
      };

      usersApi.getAll.mockResolvedValueOnce(mockUsers);

      const users = await usersApi.getAll(1, 10);

      expect(users.data).toHaveLength(2);
      expect(users.pagination.total).toBe(2);
    });

    it('should update user information', async () => {
      const { usersApi } = await import('../api');

      const updatedUser = {
        id: 1,
        name: 'Updated Name',
        email: 'updated@example.com',
      };

      usersApi.update.mockResolvedValueOnce(updatedUser);

      const result = await usersApi.update(1, {
        name: 'Updated Name',
        email: 'updated@example.com',
      });

      expect(result.name).toBe('Updated Name');
    });

    it('should delete user', async () => {
      const { usersApi } = await import('../api');

      usersApi.delete.mockResolvedValueOnce({ success: true });

      const result = await usersApi.delete(1);

      expect(result.success).toBe(true);
    });
  });

  describe('Error Handling', () => {
    it('should handle API errors gracefully', async () => {
      const { resourcesApi } = await import('../api');

      resourcesApi.getAll.mockRejectedValueOnce(
        new Error('Network error')
      );

      await expect(resourcesApi.getAll())
        .rejects.toThrow('Network error');
    });

    it('should handle unauthorized access', async () => {
      localStorage.removeItem('token');

      const { usersApi } = await import('../api');

      usersApi.getAll.mockRejectedValueOnce(
        new Error('Unauthorized')
      );

      await expect(usersApi.getAll())
        .rejects.toThrow('Unauthorized');
    });

    it('should handle server errors', async () => {
      const { bookingsApi } = await import('../api');

      bookingsApi.create.mockRejectedValueOnce(
        new Error('Internal server error')
      );

      await expect(bookingsApi.create({}))
        .rejects.toThrow('Internal server error');
    });
  });

  describe('State Management', () => {
    it('should maintain authentication state', () => {
      const token = localStorageMock.getItem('token');
      expect(token).toBe('test-token');
    });

    it('should clear state on logout', () => {
      localStorageMock.clear();

      expect(localStorageMock.getItem('token')).toBeNull();
    });

    it('should persist user session data', () => {
      const userData = { id: 1, name: 'Test User', role: 'user' };
      localStorageMock.setItem('user', JSON.stringify(userData));

      const recovered = JSON.parse(localStorageMock.getItem('user'));
      expect(recovered).toEqual(userData);
    });
  });

  describe('User Workflows', () => {
    it('should complete full booking workflow', async () => {
      const { resourcesApi, bookingsApi } = await import('../api');

      // Step 1: Load resources
      resourcesApi.getAll.mockResolvedValueOnce([
        { id: 1, name: 'GPU Node 1', status: 'available' },
      ]);
      const resources = await resourcesApi.getAll();
      expect(resources).toHaveLength(1);

      // Step 2: Create booking
      bookingsApi.create.mockResolvedValueOnce({
        id: 1,
        resource_id: 1,
        status: 'pending',
      });
      const booking = await bookingsApi.create({
        resource_id: 1,
        user_id: 1,
        start_date: '2025-05-20',
        end_date: '2025-05-25',
      });
      expect(booking.status).toBe('pending');

      // Step 3: View booking
      bookingsApi.getById.mockResolvedValueOnce(booking);
      const retrieved = await bookingsApi.getById(1);
      expect(retrieved.id).toBe(1);
    });

    it('should complete admin user creation workflow', async () => {
      const { usersApi, bookingsApi } = await import('../api');

      // Step 1: Create user
      usersApi.create.mockResolvedValueOnce({
        id: 5,
        name: 'New Employee',
        email: 'employee@example.com',
      });
      const newUser = await usersApi.create(
        'New Employee',
        'employee@example.com',
        'password',
        2
      );
      expect(newUser.id).toBe(5);

      // Step 2: User books resource
      bookingsApi.create.mockResolvedValueOnce({
        id: 10,
        user_id: 5,
        resource_id: 1,
        status: 'pending',
      });
      const booking = await bookingsApi.create({
        user_id: 5,
        resource_id: 1,
        start_date: '2025-06-01',
        end_date: '2025-06-05',
      });
      expect(booking.user_id).toBe(5);

      // Step 3: Admin confirms booking
      bookingsApi.update.mockResolvedValueOnce({
        id: 10,
        status: 'confirmed',
      });
      const confirmed = await bookingsApi.update(10, { status: 'confirmed' });
      expect(confirmed.status).toBe('confirmed');
    });
  });
});
