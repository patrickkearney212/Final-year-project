const logger = require('../utils/logger');

const validateUser = (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      error: 'Name, email, and password are required',
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid email format',
    });
  }

  next();
};

const validateResource = (req, res, next) => {
  const { name, description, location, ownerId } = req.body;

  if (!name || !description || !location || !ownerId) {
    return res.status(400).json({
      success: false,
      error: 'Name, description, location, and ownerId are required',
    });
  }

  next();
};

const validateBooking = (req, res, next) => {
  const { resourceId, userId, startDate, endDate } = req.body;

  if (!resourceId || !userId || !startDate || !endDate) {
    return res.status(400).json({
      success: false,
      error: 'Resource ID, user ID, start date, and end date are required',
    });
  }

  if (new Date(startDate) >= new Date(endDate)) {
    return res.status(400).json({
      success: false,
      error: 'Start date must be before end date',
    });
  }

  next();
};

module.exports = {
  validateUser,
  validateResource,
  validateBooking,
};
