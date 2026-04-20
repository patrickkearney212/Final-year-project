import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { usersApi, bookingsApi, resourcesApi } from '../api';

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

// Mock fetch globally
global.fetch = vi.fn();

describe('Frontend User API', () => {
  beforeEach(() => {
    localStorageMock.clear();
    global.fetch.mockClear();
  });

  describe('Create User', () => {
    it('should create a new user', async () => {
      const mockUser = {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: mockUser }),
      });

      const user = await usersApi.create('John Doe', 'john@example.com', 'password123', 1);

      expect(user).toEqual(mockUser);
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/users'),
        expect.any(Object)
      );
    });

    it('should handle user creation error', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        json: async () => ({ error: 'Email already exists' }),
      });

      await expect(usersApi.create('John', 'john@example.com', 'pass', 1))
        .rejects.toThrow();
    });
  });

  describe('Fetch Users', () => {
    it('should fetch all users with pagination', async () => {
      const mockUsers = {
        data: [
          { id: 1, name: 'User 1', email: 'user1@example.com' },
          { id: 2, name: 'User 2', email: 'user2@example.com' },
        ],
        pagination: { page: 1, limit: 10, total: 2 },
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, ...mockUsers }),
      });

      const result = await usersApi.getAll(1, 10);

      expect(Array.isArray(result.data)).toBe(true);
      expect(result.data.length).toBe(2);
    });

    it('should fetch user by ID', async () => {
      const mockUser = {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: mockUser }),
      });

      const user = await usersApi.getById(1);

      expect(user).toEqual(mockUser);
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/users/1'),
        expect.any(Object)
      );
    });
  });

  describe('Update User', () => {
    it('should update user information', async () => {
      const updatedUser = {
        id: 1,
        name: 'Jane Doe',
        email: 'jane@example.com',
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: updatedUser }),
      });

      const result = await usersApi.update(1, {
        name: 'Jane Doe',
        email: 'jane@example.com',
      });

      expect(result.name).toBe('Jane Doe');
    });
  });

  describe('Delete User', () => {
    it('should delete a user', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true }),
      });

      const result = await usersApi.delete(1);

      expect(result.success).toBe(true);
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/users/1'),
        expect.objectContaining({ method: 'DELETE' })
      );
    });
  });

  describe('User Login', () => {
    it('should login user and store token', async () => {
      const mockResponse = {
        token: 'jwt-token-12345',
        user: { id: 1, email: 'john@example.com', name: 'John Doe' },
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: mockResponse }),
      });

      const result = await usersApi.login('john@example.com', 'password123');

      expect(result.token).toBe('jwt-token-12345');
      expect(localStorageMock.getItem('token')).toBe('jwt-token-12345');
    });

    it('should handle login error with invalid credentials', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        json: async () => ({ error: 'Invalid credentials' }),
      });

      await expect(usersApi.login('john@example.com', 'wrongpassword'))
        .rejects.toThrow();
    });
  });

  describe('User Logout', () => {
    it('should clear token on logout', () => {
      localStorageMock.setItem('token', 'jwt-token-12345');
      expect(localStorageMock.getItem('token')).toBe('jwt-token-12345');

      usersApi.logout();

      expect(localStorageMock.getItem('token')).toBeNull();
    });
  });
});

describe('Frontend Booking API', () => {
  beforeEach(() => {
    global.fetch.mockClear();
    localStorageMock.setItem('token', 'test-token');
  });

  describe('Create Booking', () => {
    it('should create a new booking', async () => {
      const mockBooking = {
        id: 1,
        resource_id: 1,
        user_id: 1,
        start_date: '2025-05-20',
        end_date: '2025-05-25',
        status: 'pending',
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: mockBooking }),
      });

      const booking = await bookingsApi.create({
        resource_id: 1,
        user_id: 1,
        start_date: '2025-05-20',
        end_date: '2025-05-25',
      });

      expect(booking).toEqual(mockBooking);
      expect(booking.status).toBe('pending');
    });

    it('should reject booking with invalid dates', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        json: async () => ({ error: 'End date must be after start date' }),
      });

      await expect(bookingsApi.create({
        resource_id: 1,
        user_id: 1,
        start_date: '2025-05-25',
        end_date: '2025-05-20',
      })).rejects.toThrow();
    });
  });

  describe('Fetch Bookings', () => {
    it('should fetch all bookings with pagination', async () => {
      const mockBookings = {
        data: [
          { id: 1, resource_id: 1, user_id: 1, status: 'pending' },
          { id: 2, resource_id: 2, user_id: 1, status: 'confirmed' },
        ],
        pagination: { page: 1, limit: 10, total: 2 },
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockBookings,
      });

      const result = await bookingsApi.getAll(1, 10);

      expect(Array.isArray(result.data)).toBe(true);
      expect(result.data.length).toBe(2);
    });

    it('should fetch bookings by status', async () => {
      const mockBookings = {
        data: [
          { id: 1, status: 'confirmed' },
          { id: 2, status: 'confirmed' },
        ],
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockBookings,
      });

      const result = await bookingsApi.getAll(1, 10, 'confirmed');

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('status=confirmed'),
        expect.any(Object)
      );
    });

    it('should fetch booking by ID', async () => {
      const mockBooking = {
        id: 1,
        resource_id: 1,
        user_id: 1,
        status: 'pending',
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: mockBooking }),
      });

      const booking = await bookingsApi.getById(1);

      expect(booking).toEqual(mockBooking);
    });

    it('should fetch user bookings', async () => {
      const mockBookings = {
        data: [
          { id: 1, user_id: 1, status: 'pending' },
          { id: 2, user_id: 1, status: 'confirmed' },
        ],
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockBookings,
      });

      const result = await bookingsApi.getUserBookings(1);

      expect(result.data.every(b => b.user_id === 1)).toBe(true);
    });

    it('should fetch resource bookings', async () => {
      const mockBookings = {
        data: [
          { id: 1, resource_id: 1, status: 'pending' },
          { id: 2, resource_id: 1, status: 'confirmed' },
        ],
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockBookings,
      });

      const result = await bookingsApi.getResourceBookings(1);

      expect(result.data.every(b => b.resource_id === 1)).toBe(true);
    });
  });

  describe('Update Booking Status', () => {
    it('should update booking status to confirmed', async () => {
      const updatedBooking = {
        id: 1,
        status: 'confirmed',
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: updatedBooking }),
      });

      const booking = await bookingsApi.update(1, { status: 'confirmed' });

      expect(booking.status).toBe('confirmed');
    });

    it('should update booking status to cancelled', async () => {
      const updatedBooking = {
        id: 1,
        status: 'cancelled',
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: updatedBooking }),
      });

      const booking = await bookingsApi.update(1, { status: 'cancelled' });

      expect(booking.status).toBe('cancelled');
    });
  });

  describe('Delete Booking', () => {
    it('should delete a booking', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true }),
      });

      const result = await bookingsApi.delete(1);

      expect(result.success).toBe(true);
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/bookings/1'),
        expect.objectContaining({ method: 'DELETE' })
      );
    });
  });
});

describe('Frontend Resources API', () => {
  beforeEach(() => {
    global.fetch.mockClear();
    localStorageMock.setItem('token', 'test-token');
  });

  describe('Fetch Resources', () => {
    it('should fetch all resources with pagination', async () => {
      const mockResources = [
        { id: 1, name: 'CPU Node 1', status: 'available' },
        { id: 2, name: 'CPU Node 2', status: 'available' },
      ];

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: mockResources }),
      });

      const resources = await resourcesApi.getAll(1, 10);

      expect(Array.isArray(resources)).toBe(true);
      expect(resources.length).toBe(2);
    });

    it('should fetch resource by ID', async () => {
      const mockResource = {
        id: 1,
        name: 'CPU Node 1',
        description: 'High-performance CPU node',
        status: 'available',
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: mockResource }),
      });

      const resource = await resourcesApi.getById(1);

      expect(resource).toEqual(mockResource);
    });
  });

  describe('Create Resource', () => {
    it('should create a new resource', async () => {
      const mockResource = {
        id: 1,
        name: 'GPU Node',
        description: 'High-performance GPU',
        location: 'Lab A',
        owner_id: 1,
        status: 'available',
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: mockResource }),
      });

      const resource = await resourcesApi.create(
        'GPU Node',
        'High-performance GPU',
        'Lab A',
        1,
        'available'
      );

      expect(resource.name).toBe('GPU Node');
      expect(resource.status).toBe('available');
    });
  });

  describe('Update Resource', () => {
    it('should update resource status', async () => {
      const updatedResource = {
        id: 1,
        name: 'CPU Node 1',
        status: 'maintenance',
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, data: updatedResource }),
      });

      const resource = await resourcesApi.update(1, { status: 'maintenance' });

      expect(resource.status).toBe('maintenance');
    });
  });

  describe('Delete Resource', () => {
    it('should delete a resource', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true }),
      });

      const result = await resourcesApi.delete(1);

      expect(result.success).toBe(true);
    });
  });
});
