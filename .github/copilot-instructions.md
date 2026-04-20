# Copilot Instructions for Node.js + PostgreSQL Project

## Project Overview

Server Resource Management System - A complete Node.js REST API for managing server resources, bookings, and user roles with PostgreSQL database integration.

## Architecture Overview

- **Database Layer** (`config/db.js`): Connection pooling using `pg.Pool` for efficient resource management
- **Schema** (`config/schema.js`): Database initialization with automatic table creation and indexes
- **Models** (`models/`): Data abstraction layer with static query methods
- **Controllers** (`controllers/`): Business logic for each resource type
- **Routes** (`routes/`): Express REST endpoint handlers
- **Middleware** (`middleware/`): Authentication, validation, error handling
- **Entry Point** (`server.js`): Express server setup and route registration

## Database Setup (Critical)

### Initialization

```bash
npm install              # Install dependencies
npm run db:init          # Create tables, indexes, and default roles
npm run db:reset         # Drop all tables and reinitialize (DELETES DATA)
```

### Environment Variables (.env required)

```
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=resource_management
PORT=3000
JWT_SECRET=your-secret-key
```

### Key Files

- `config/schema.js` - Creates all tables (users, resources, bookings, roles) with constraints
- `config/db.js` - PostgreSQL connection pool
- `DATABASE_SETUP.md` - Comprehensive database setup guide

## Data Model

### Tables

- **users** - User accounts with role_id foreign key
- **resources** - Server resources with owner_id and status
- **bookings** - Resource bookings with date validation (end_date > start_date)
- **roles** - 3 default roles (user, manager, admin) with JSON permissions

### Key Constraints

- Foreign key: users.role_id → roles.id
- Foreign key: resources.owner_id → users.id
- Foreign key: bookings.resource_id, user_id → resources, users
- Check constraint: bookings.end_date > bookings.start_date
- Indexes on: email, role_id, status, dates

## Core Patterns

### Models (4 total)

All models in `models/` use static methods:

```javascript
class UserModel {
  static async getAllUsers(limit, offset) { /* paginated SELECT */ }
  static async getUserById(id) { /* SELECT WHERE id */ }
  static async createUser(name, email, hash, role) { /* INSERT */ }
  static async updateUser(id, ...fields) { /* UPDATE */ }
  static async deleteUser(id) { /* DELETE */ }
  static async getUserCount() { /* COUNT(*) */ }
}
```

### Controllers (4 total)

Controllers wrap models with error handling and JSON responses:

```javascript
static async getUsers(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const users = await UserModel.getAllUsers(limit, offset);
    res.json({ success: true, data: users, pagination: {...} });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
```

### Routes

Standard REST endpoints with CRUD operations:

```javascript
router.get('/', Controller.getAll);           // List with pagination
router.get('/:id', Controller.getById);       // Get one
router.post('/', Controller.create);          // Create
router.put('/:id', Controller.update);        // Update
router.delete('/:id', Controller.delete);     // Delete
```

## API Response Format

```javascript
// Success
{ success: true, data: {...}, message: "..." }

// Paginated list
{ success: true, data: [...], pagination: { page, limit, total, pages } }

// Error
{ success: false, error: "message" }
```

## Middleware Stack

- **auth.js** - JWT verification (not required on all routes currently)
- **validation.js** - Input validation helpers for users, resources, bookings
- **errorHandler.js** - Centralized error response formatting

## Configuration & Constants

`config/constants.js` defines:

- ROLES: {user, manager, admin}
- RESOURCE_STATUS: {available, booked, maintenance, retired}
- BOOKING_STATUS: {pending, confirmed, cancelled, completed}
- Default pagination: 10 items/page, max 100

## Essential Commands

```bash
npm install              # Install all packages
npm run dev              # Start with nodemon (development)
npm start                # Start production
npm run db:init          # Initialize database tables
npm run db:reset         # Reset database (WARNING: deletes all data)
npm test                 # Run jest tests
```

## Adding New Resources (4-step pattern)

### 1. Database (if needed)
Add table to `config/schema.js` createTables() function

### 2. Model (`models/newModel.js`)
```javascript
const pool = require('../config/db');
class NewModel {
  static async getAll(limit, offset) {
    const result = await pool.query('SELECT * FROM new_table LIMIT $1 OFFSET $2', [limit, offset]);
    return result.rows;
  }
}
```

### 3. Controller (`controllers/newController.js`)
```javascript
const NewModel = require('../models/newModel');
class NewController {
  static async getAll(req, res) {
    try {
      const data = await NewModel.getAll(limit, offset);
      res.json({ success: true, data });
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}
```

### 4. Routes (`routes/new.js`)
```javascript
const express = require('express');
const NewController = require('../controllers/newController');
const router = express.Router();
router.get('/', NewController.getAll);
module.exports = router;
```

Then register in `server.js`: `app.use('/api/new', require('./routes/new'))`

## Database Query Pattern

**Always use parameterized queries to prevent SQL injection:**

```javascript
// [OK] CORRECT
const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);

// ✗ WRONG - SQL injection vulnerability
const result = await pool.query(`SELECT * FROM users WHERE id = ${id}`);
```

## Logging

- `utils/logger.js` - info(), error(), warn(), debug()
- Logs written to `logs/app.log` and `logs/error.log`
- Debug logs only in development mode

## Common Tasks

- **Paginate results**: Use `limit` and `offset` parameters, calculate offset as `(page - 1) * limit`
- **Count total**: Separate COUNT query, return in pagination object
- **Validate dates**: Check `endDate > startDate` in middleware or controller
- **Hash passwords**: Import bcrypt, use before UserModel.createUser()
- **Update .env**: Copy .env.example, fill in PostgreSQL credentials
- **Test endpoints**: Use curl or Postman with JSON body

## External Dependencies

- **express** - Web framework and routing
- **pg** - PostgreSQL client with connection pooling
- **dotenv** - Environment variables from .env
- **jsonwebtoken** - JWT token creation/verification
- **cors** - Cross-origin request handling
- **nodemon** (dev) - Auto-reload during development
- **jest** (dev) - Testing framework

## Database Connection Flow

1. `config/db.js` creates single Pool instance exported for reuse
2. Models import pool and call `pool.query(sql, params)`
3. Controllers import Models and handle pagination/responses
4. Routes import Controllers and define endpoints
5. `server.js` registers all route modules
6. Connection pooling auto-manages lifecycle (no manual .release() needed)

---

Last updated: January 22, 2026 | Version: 1.0.0

