# Server Resource Management System

A comprehensive Node.js REST API for managing server resources, bookings, and user roles with PostgreSQL database integration.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Database Setup](#database-setup)
- [Environment Configuration](#environment-configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Development](#development)
- [Troubleshooting](#troubleshooting)

## Features

- [OK] **Complete CRUD Operations** for Users, Resources, Bookings, and Roles
- [OK] **Role-Based Access Control** (User, Manager, Admin)
- [OK] **JWT Authentication** ready for integration
- [OK] **Booking Management** with date validation
- [OK] **Resource Tracking** with status management
- [OK] **Pagination** for all list endpoints
- [OK] **Input Validation** middleware
- [OK] **Comprehensive Error Handling**
- [OK] **File-Based Logging** system
- [OK] **CORS Support** for cross-origin requests

## Prerequisites

Before you begin, ensure you have:

- **Node.js** 16.0.0 or higher
- **npm** 8.0.0 or higher
- **PostgreSQL** 12.0 or higher

## Installation

### 1. Navigate to Project

```bash
cd c:\Users\patke\OneDrive\Desktop\FinalYearProject
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example configuration:

```bash
# Windows PowerShell
Copy-Item .env.example -Destination .env
```

Edit `.env` with your PostgreSQL credentials:

```env
DB_USER=postgres
DB_PASSWORD=your_actual_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=resource_management
PORT=3000
NODE_ENV=development
JWT_SECRET=your-secret-key
JWT_EXPIRY=86400
```

## Database Setup

### 1. Create PostgreSQL Database

```sql
CREATE DATABASE resource_management;
```

### 2. Initialize Tables and Schema

```bash
npm run db:init
```

This command will:
- Create all tables (users, resources, bookings, roles)
- Set up indexes for performance
- Insert default roles (user, manager, admin)

**To reset the database (removes all data):**

```bash
npm run db:reset
```

## Environment Configuration

Update `.env` with your settings:

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_USER` | PostgreSQL user | postgres |
| `DB_PASSWORD` | PostgreSQL password | (required) |
| `DB_HOST` | Database host | localhost |
| `DB_PORT` | Database port | 5432 |
| `DB_NAME` | Database name | resource_management |
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment | development |
| `JWT_SECRET` | JWT secret key | your-secret-key |
| `JWT_EXPIRY` | Token expiry (seconds) | 86400 |

## Running the Application

### Development (with auto-reload)

```bash
npm run dev
```

### Production

```bash
npm start
```

### Tests

```bash
npm test
```

## API Documentation

**Base URL**: `http://localhost:3000/api`

### Users Endpoints

```
GET    /users           - Get all users (paginated)
GET    /users/:id       - Get user by ID
POST   /users           - Create new user
PUT    /users/:id       - Update user
DELETE /users/:id       - Delete user
```

**Example - Create User:**

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"Pass123"}'
```

### Resources Endpoints

```
GET    /resources       - Get all resources
GET    /resources/:id   - Get resource by ID
POST   /resources       - Create new resource
PUT    /resources/:id   - Update resource
DELETE /resources/:id   - Delete resource
```

**Example - Create Resource:**

```bash
curl -X POST http://localhost:3000/api/resources \
  -H "Content-Type: application/json" \
  -d '{"name":"Server-01","description":"Web server","location":"DC-A","ownerId":1}'
```

### Bookings Endpoints

```
GET    /bookings        - Get all bookings
GET    /bookings/:id    - Get booking by ID
POST   /bookings        - Create new booking
PUT    /bookings/:id    - Update booking
DELETE /bookings/:id    - Cancel booking
```

**Example - Create Booking:**

```bash
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"resourceId":1,"userId":2,"startDate":"2025-02-01T09:00:00Z","endDate":"2025-02-05T17:00:00Z"}'
```

### Roles Endpoints

```
GET    /roles           - Get all roles
GET    /roles/:id       - Get role by ID
POST   /roles           - Create new role
PUT    /roles/:id       - Update role
DELETE /roles/:id       - Delete role
```

### Health Check

```bash
curl http://localhost:3000/health
```

### Pagination

```
GET /api/users?page=2&limit=20
```

**Parameters:**
- `page` (default: 1)
- `limit` (default: 10, max: 100)

## Project Structure


```
server-resource-management/
├── config/
│   ├── db.js                 # Database connection pool
│   ├── schema.js             # Database schema initialization
│   └── constants.js          # Application constants
├── controllers/
│   ├── userController.js
│   ├── resourceController.js
│   ├── bookingController.js
│   └── roleController.js
├── routes/
│   ├── users.js
│   ├── resources.js
│   ├── bookings.js
│   └── roles.js
├── models/
│   ├── userModel.js
│   ├── resourceModel.js
│   ├── bookingModel.js
│   └── roleModel.js
├── middleware/
│   ├── auth.js
│   ├── validation.js
│   └── errorHandler.js
├── utils/
│   ├── logger.js
│   └── helpers.js
├── tests/
│   ├── users.test.js
│   └── bookings.test.js
├── logs/                     # Generated log files
├── server.js                 # Application entry point
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Database Schema

### Tables Created by `npm run db:init`

**Users Table:**
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role_id INTEGER REFERENCES roles(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Resources Table:**
```sql
CREATE TABLE resources (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'available',
  location VARCHAR(150),
  owner_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Bookings Table:**
```sql
CREATE TABLE bookings (
  id SERIAL PRIMARY KEY,
  resource_id INTEGER NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT valid_dates CHECK (end_date > start_date)
);
```

**Roles Table:**
```sql
CREATE TABLE roles (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  permissions JSONB DEFAULT '[]',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Default Roles (Inserted Automatically)

- **user**: Basic permissions (view resources, create bookings)
- **manager**: Resource management and booking approval
- **admin**: Full system access

## Response Format

All API responses follow this structure:

**Success Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Error description"
}
```

**Paginated Response:**
```json
{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "pages": 5
  }
}
```

## Logging

Logs are automatically stored in the `logs/` directory:

- `app.log` - General application logs
- `error.log` - Error logs only

Log entries include timestamps and severity levels (INFO, WARN, ERROR, DEBUG).

## Common Issues & Solutions

### Port Already in Use

```powershell
# Find and stop process using port 3000
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force
```

### Database Connection Failed

- Verify PostgreSQL is running
- Check .env credentials match your PostgreSQL setup
- Ensure database exists: `CREATE DATABASE resource_management;`

### JWT Token Errors

Include proper Authorization header:

```bash
curl -H "Authorization: Bearer <your_token>" http://localhost:3000/api/users
```

## Development Tips

### Adding a New Model

1. Create `models/newModel.js` with static methods
2. Import pool from `config/db.js`
3. Use parameterized queries: `pool.query('SELECT * FROM table WHERE id = $1', [id])`

### Adding a New Controller

1. Create `controllers/newController.js`
2. Import the model
3. Wrap operations in try-catch with proper error responses

### Adding a New Route

1. Create `routes/newRoute.js`
2. Import express and controller
3. Register in `server.js`: `app.use('/api/new-endpoint', require('./routes/newRoute'))`

## Performance Optimization

- Database indexes are created automatically on key columns
- Connection pooling optimizes database connections
- Pagination is built into all list endpoints
- Consider adding caching for frequently accessed data

## Security Notes

⚠️ **Important for Production:**

1. Change `JWT_SECRET` in `.env`
2. Hash passwords before storage (use bcrypt)
3. Use HTTPS instead of HTTP
4. Implement rate limiting
5. Add CSRF protection
6. Validate all inputs server-side

## Commands Reference

```bash
# Install dependencies
npm install

# Start development server (auto-reload)
npm run dev

# Start production server
npm start

# Initialize database
npm run db:init

# Reset database (DELETES ALL DATA)
npm run db:reset

# Run tests
npm test
```

## License

ISC

---

**Last Updated**: January 22, 2026  
**Version**: 1.0.0### Users
- `GET /api/users` - Get all users (with pagination)
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Resources
- `GET /api/resources` - Get all resources (with pagination)
- `GET /api/resources/:id` - Get resource by ID
- `POST /api/resources` - Create new resource
- `PUT /api/resources/:id` - Update resource
- `DELETE /api/resources/:id` - Delete resource

### Bookings
- `GET /api/bookings` - Get all bookings (with pagination)
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Delete booking

### Roles
- `GET /api/roles` - Get all roles
- `GET /api/roles/:id` - Get role by ID
- `POST /api/roles` - Create new role
- `PUT /api/roles/:id` - Update role
- `DELETE /api/roles/:id` - Delete role

### Health
- `GET /health` - Health check endpoint

## Example Requests

**Create a user:**
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "user"
  }'
```

**Create a resource:**
```bash
curl -X POST http://localhost:3000/api/resources \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Server A",
    "description": "Production server",
    "location": "Data Center 1",
    "ownerId": 1,
    "status": "available"
  }'
```

**Create a booking:**
```bash
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "resourceId": 1,
    "userId": 1,
    "startDate": "2025-02-01",
    "endDate": "2025-02-05"
  }'
```

**Get all users with pagination:**
```bash
curl http://localhost:3000/api/users?page=1&limit=10
```

## Architecture Overview

- **Models**: Database abstraction layer handling all database queries
- **Controllers**: Business logic for processing requests and responses
- **Routes**: Express route handlers mapping endpoints to controllers
- **Middleware**: Authentication, validation, and error handling
- **Utils**: Logging, helpers, and utility functions
- **Config**: Database connection pool and application constants

## Key Features

- ✅ RESTful API design
- ✅ PostgreSQL database integration
- ✅ Connection pooling for efficiency
- ✅ Pagination support for list endpoints
- ✅ Error handling middleware
- ✅ Input validation
- ✅ JWT authentication ready
- ✅ Logging system
- ✅ CORS enabled
- ✅ Environment-based configuration

## Development

**Run tests:**
```bash
npm test
```

**Enable debug logging:**
```bash
NODE_ENV=development npm run dev
```

## Troubleshooting

**Cannot connect to database:**
- Verify PostgreSQL is running
- Check database credentials in `.env`
- Ensure database exists: `CREATE DATABASE resource_management;`

**Port already in use:**
- Change PORT in `.env` file
- Or kill existing process: `lsof -i :3000` (Linux/Mac) or `netstat -ano | findstr :3000` (Windows)

## Dependencies

- **express:** Web framework
- **pg:** PostgreSQL client
- **dotenv:** Environment variable management
- **jsonwebtoken:** JWT token generation
- **cors:** Cross-Origin Resource Sharing
- **nodemon:** Development auto-reload (dev only)

## License

ISC
