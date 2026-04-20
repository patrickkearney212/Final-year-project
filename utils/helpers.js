// String utilities
const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

const formatDate = (date) => {
  return new Date(date).toISOString().split('T')[0];
};

// Pagination helper
const getPaginationParams = (query) => {
  const page = Math.max(1, parseInt(query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 10));
  const offset = (page - 1) * limit;

  return { page, limit, offset };
};

// Response formatter
const formatResponse = (success, data = null, message = null, error = null) => {
  return {
    success,
    ...(data && { data }),
    ...(message && { message }),
    ...(error && { error }),
  };
};

// Error response helper
const errorResponse = (message, statusCode = 500) => {
  return {
    statusCode,
    message,
  };
};

// Validation helpers
const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const isValidDate = (dateString) => {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date);
};

module.exports = {
  capitalize,
  formatDate,
  getPaginationParams,
  formatResponse,
  errorResponse,
  isValidEmail,
  isValidDate,
};
