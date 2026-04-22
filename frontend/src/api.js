/**
 * API Client for HPC Resource Booking System
 * Handles all communication with the backend server
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// ─── Helper function for API calls ─────────────────────────────────────────────
async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Add token if available
  const token = localStorage.getItem('token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API Error: ${endpoint}`, error);
    throw error;
  }
}

// ─── Resources API ────────────────────────────────────────────────────────────
export const resourcesApi = {
  /**
   * Get all available resources
   * @param {number} page - Page number (default: 1)
   * @param {number} limit - Items per page (default: 10)
   */
  getAll: async (page = 1, limit = 10) => {
    const response = await apiCall(`/resources?page=${page}&limit=${limit}`);
    return response.data;
  },

  /**
   * Get a specific resource by ID
   */
  getById: async (id) => {
    const response = await apiCall(`/resources/${id}`);
    return response.data;
  },

  /**
   * Create a new resource (admin only)
   */
  create: async (name, description, location, ownerId, status = 'available', documentation = ' ') => {
    const response = await apiCall('/resources', {
      method: 'POST',
      body: JSON.stringify({ name, description, location, ownerId, status, documentation }),
    });
    return response.data;
  },

  /**
   * Update a resource
   */
  update: async (id, updates) => {
    const response = await apiCall(`/resources/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return response.data;
  },

  /**
   * Delete a resource
   */
  delete: async (id) => {
    return await apiCall(`/resources/${id}`, { method: 'DELETE' });
  },
};

// ─── Bookings API ─────────────────────────────────────────────────────────────
export const bookingsApi = {
  /**
   * Get all bookings with optional filtering
   */
  getAll: async (page = 1, limit = 10, status = null) => {
    let endpoint = `/bookings?page=${page}&limit=${limit}`;
    if (status) endpoint += `&status=${status}`;
    const response = await apiCall(endpoint);
    return response;
  },

  /**
   * Get a specific booking by ID
   */
  getById: async (id) => {
    const response = await apiCall(`/bookings/${id}`);
    return response.data;
  },

  /**
   * Get bookings for a specific user
   */
  getUserBookings: async (userId, page = 1, limit = 10) => {
    const response = await apiCall(`/bookings/user/${userId}?page=${page}&limit=${limit}`);
    return response;
  },
checkAvailability: async (resourceId, startDate, endDate) => {
  const response = await apiCall(
    `/bookings/check-availability?resourceId=${resourceId}&startDate=${startDate}&endDate=${endDate}`
  );
  return response.data;
},
  /**
   * Get bookings for a specific resource
   */
  getResourceBookings: async (resourceId, page = 1, limit = 10) => {
    const response = await apiCall(`/bookings/resource/${resourceId}?page=${page}&limit=${limit}`);
    return response;
  },

  /**
   * Create a new booking
   */
  create: async (bookingData) => {
    const response = await apiCall('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
    return response.data;
  },
 /**
   * Update booking status
   */
  updateStatus: async (id, status, reason = null) => {
    const response = await apiCall(`/bookings/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, reason }),
    });
    return response.data;
  },

  /**
  /**
   * Update an existing booking
   */
  update: async (id, updates) => {
    const response = await apiCall(`/bookings/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return response.data;
  },

  /**
   * Delete a booking
   */
  delete: async (id) => {
    return await apiCall(`/bookings/${id}`, { method: 'DELETE' });
  },
};

// ─── Users API ────────────────────────────────────────────────────────────────
export const usersApi = {
  /**
   * Get all users
   */
  getAll: async (page = 1, limit = 10) => {
    const response = await apiCall(`/users?page=${page}&limit=${limit}`);
    return response;
  },

  /**
   * Get a specific user
   */
  getById: async (id) => {
    const response = await apiCall(`/users/${id}`);
    return response.data;
  },

  /**
   * Create a new user
   */
  create: async (name, email, password, roleId) => {
    const response = await apiCall('/users', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, roleId }),
    });
    return response.data;
  },

  /**
   * Update user information
   */
  update: async (id, updates) => {
    const response = await apiCall(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return response.data;
  },

  /**
   * Delete a user
   */
  delete: async (id) => {
    return await apiCall(`/users/${id}`, { method: 'DELETE' });
  },

  /**
   * Login user (returns token)
   */
  login: async (email, password) => {
    const response = await apiCall('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (response.token) {
      localStorage.setItem('token', response.token);
    }
    return { id: response.data.id, email: response.data.email, name: response.data.name };
  },

  /**
   * Logout user
   */
  logout: () => {
    localStorage.removeItem('token');
  },
};

// ─── Roles API ────────────────────────────────────────────────────────────────
export const rolesApi = {
  /**
   * Get all roles
   */
  getAll: async () => {
    const response = await apiCall('/roles');
    return response.data;
  },

  /**
   * Get a specific role
   */
  getById: async (id) => {
    const response = await apiCall(`/roles/${id}`);
    return response.data;
  },

  /**
   * Create a new role
   */
  create: async (name, permissions) => {
    const response = await apiCall('/roles', {
      method: 'POST',
      body: JSON.stringify({ name, permissions }),
    });
    return response.data;
  },

  /**
   * Update a role
   */
  update: async (id, updates) => {
    const response = await apiCall(`/roles/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return response.data;
  },

  /**
   * Delete a role
   */
  delete: async (id) => {
    return await apiCall(`/roles/${id}`, { method: 'DELETE' });
  },
};

// ─── Notifications API ────────────────────────────────────────────────────────
export const notificationsApi = {
  /**
   * Get all notifications
   */
  getAll: async (page = 1, limit = 10) => {
    const response = await apiCall(`/notifications?page=${page}&limit=${limit}`);
    return response;
  },

  /**
   * Get a specific notification
   */
  getById: async (id) => {
    const response = await apiCall(`/notifications/${id}`);
    return response.data;
  },

  /**
   * Create a new notification
   */
  create: async (notificationData) => {
    const response = await apiCall('/notifications', {
      method: 'POST',
      body: JSON.stringify(notificationData),
    });
    return response.data;
  },

  /**
   * Update a notification (e.g., mark as read)
   */
  update: async (id, updates) => {
    const response = await apiCall(`/notifications/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return response.data;
  },
};

export default {
  resourcesApi,
  bookingsApi,
  usersApi,
  rolesApi,
  notificationsApi,
};
