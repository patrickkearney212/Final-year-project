const fs = require('fs');
const path = require('path');

const logDir = path.join(__dirname, '../logs');

// Create logs directory if it doesn't exist
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const getTimestamp = () => new Date().toISOString();

const logger = {
  info: (message) => {
    const log = `[${getTimestamp()}] INFO: ${message}`;
    console.log(log);
    fs.appendFileSync(path.join(logDir, 'app.log'), log + '\n');
  },

  error: (message) => {
    const log = `[${getTimestamp()}] ERROR: ${message}`;
    console.error(log);
    fs.appendFileSync(path.join(logDir, 'error.log'), log + '\n');
  },

  warn: (message) => {
    const log = `[${getTimestamp()}] WARN: ${message}`;
    console.warn(log);
    fs.appendFileSync(path.join(logDir, 'app.log'), log + '\n');
  },

  debug: (message) => {
    if (process.env.NODE_ENV === 'development') {
      const log = `[${getTimestamp()}] DEBUG: ${message}`;
      console.log(log);
    }
  },
};

module.exports = logger;
