module.exports = {
  
  ROLES: {
    ADMIN: 'admin',
    MANAGER: 'manager',
    USER: 'user',
  },


  RESOURCE_STATUS: {
    AVAILABLE: 'available',
    BOOKED: 'booked',
    MAINTENANCE: 'maintenance',
    RETIRED: 'retired',
  },


  BOOKING_STATUS: {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    CANCELLED: 'cancelled',
    COMPLETED: 'completed',
  },

 
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,

  JWT_EXPIRY: 86400, // 24 hours
  TOKEN_REFRESH_TIME: 3600, // 1 hour

  
  MESSAGES: {
    SUCCESS: 'Operation successful',
    ERROR: 'Operation failed',
    NOT_FOUND: 'Resource not found',
    UNAUTHORIZED: 'Unauthorized access',
    FORBIDDEN: 'Access forbidden',
    VALIDATION_ERROR: 'Validation error',
    CONFLICT: 'Resource conflict',
  },


  STATUS_CODES: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_ERROR: 500,
  },
};
