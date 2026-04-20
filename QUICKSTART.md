# Quick Start Guide

Get the Server Resource Management System running in 5 minutes.

## Prerequisites

- Node.js 16+ installed
- PostgreSQL 12+ installed and running
- PostgreSQL password ready

## 5-Minute Setup

### Step 1: Install Dependencies (1 min)

```bash
npm install
```

### Step 2: Create Database (1 min)

Open PowerShell/Command Prompt:

```bash
psql -U postgres -c "CREATE DATABASE resource_management;"
```

### Step 3: Configure Environment (1 min)

```bash
Copy-Item .env.example -Destination .env
```

Edit `.env` - change `DB_PASSWORD` to your PostgreSQL password:

```
DB_USER=postgres
DB_PASSWORD=your_password_here
DB_HOST=localhost
DB_PORT=5432
DB_NAME=resource_management
PORT=3000
NODE_ENV=development
JWT_SECRET=my-secret-key
JWT_EXPIRY=86400
```

### Step 4: Initialize Database (1 min)

```bash
npm run db:init
```

You should see: `[OK] Database initialization completed successfully!`

### Step 5: Start Server (1 min)

```bash
npm run dev
```

You should see:
```
[OK] Server running on http://localhost:3000
```

## Test It Works

### Health Check

```bash
curl http://localhost:3000/health
```

Response:
```json
{
  "status": "OK",
  "timestamp": "2025-01-22T10:30:00.000Z"
}
```

### Create a User

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"Pass123"}'
```

Response:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role_id": 1,
    "created_at": "2025-01-22T10:30:00.000Z"
  },
  "message": "User created successfully"
}
```

### Get All Users

```bash
curl http://localhost:3000/api/users
```

## Common Commands

```bash
npm run dev              # Start development server (recommended)
npm start                # Start production server
npm run db:init          # Create/update database tables
npm run db:reset         # Reset database (DELETES ALL DATA)
npm test                 # Run tests
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 in use | Change PORT in .env or stop other process |
| Can't connect to database | Check PostgreSQL is running, verify password in .env |
| "Database doesn't exist" | Run `psql -U postgres -c "CREATE DATABASE resource_management;"` |
| Tables don't exist | Run `npm run db:init` |

## API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/users` | Get all users |
| POST | `/api/users` | Create user |
| GET | `/api/resources` | Get all resources |
| POST | `/api/resources` | Create resource |
| GET | `/api/bookings` | Get all bookings |
| POST | `/api/bookings` | Create booking |
| GET | `/api/roles` | Get all roles |

## Default Roles

After `npm run db:init`, these roles are created:

- **1 (user)** - Basic user permissions
- **2 (manager)** - Manager permissions
- **3 (admin)** - Full admin access

## File Structure

```
├── config/               # Configuration
│   ├── db.js            # Database connection
│   ├── schema.js        # Database tables
│   └── constants.js     # Constants
├── models/              # Database queries
├── controllers/         # Business logic
├── routes/              # API endpoints
├── middleware/          # Auth, validation
├── utils/               # Helpers, logging
├── server.js            # Main app
├── .env                 # Configuration (YOUR SETTINGS)
└── package.json         # Dependencies
```

## Next Steps

1. Read the full [README.md](README.md) for complete API documentation
2. Review [DATABASE_SETUP.md](DATABASE_SETUP.md) for advanced database configuration
3. Check `.github/copilot-instructions.md` for AI agent guidance
4. Create test resources and bookings
5. Integrate JWT authentication for production

## Documentation

- **README.md** - Full API documentation and setup guide
- **DATABASE_SETUP.md** - Detailed database configuration
- **.github/copilot-instructions.md** - AI/copilot agent instructions
- **config/constants.js** - Application constants and roles

---

**You're ready to go!** The API is running on `http://localhost:3000`

Questions? Check the troubleshooting section in README.md
