# Database Setup Guide

This guide helps you set up the PostgreSQL database for the Server Resource Management System.

## Prerequisites

- PostgreSQL 12+ installed and running
- Database admin credentials

## Windows Setup

### 1. Install PostgreSQL

1. Download from https://www.postgresql.org/download/windows/
2. Run the installer
3. During installation:
   - Choose password for `postgres` user (remember this!)
   - Default port is 5432 (keep it)
   - Default locale is fine

### 2. Verify PostgreSQL Installation

Open Command Prompt or PowerShell:

```bash
psql --version
```

### 3. Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# In the PostgreSQL prompt, create the database
CREATE DATABASE resource_management;

# Verify creation
\l

# Exit
\q
```

Alternatively, use one command:

```bash
psql -U postgres -c "CREATE DATABASE resource_management;"
```

## Application Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure .env File

```bash
Copy-Item .env.example -Destination .env
```

Edit `.env`:

```env
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=resource_management
PORT=3000
NODE_ENV=development
JWT_SECRET=your-secret-key-change-this
JWT_EXPIRY=86400
```

### 3. Initialize Database Tables

```bash
npm run db:init
```

**Output should show:**

```
[OK] Roles table created
[OK] Users table created
[OK] Resources table created
[OK] Bookings table created
[OK] Indexes created
[OK] Default roles inserted
[OK] Database initialization completed successfully!
```

### 4. Verify Tables Were Created

```bash
psql -U postgres -d resource_management -c "\dt"
```

You should see:

```
           List of relations
 Schema |   Name    | Type  |  Owner
--------+-----------+-------+----------
 public | bookings  | table | postgres
 public | resources | table | postgres
 public | roles     | table | postgres
 public | users     | table | postgres
```

## Testing Database Connection

### 1. Start the Application

```bash
npm run dev
```

### 2. Test Health Check

```bash
curl http://localhost:3000/health
```

**Expected response:**

```json
{
  "status": "OK",
  "timestamp": "2025-01-22T10:30:00.000Z"
}
```

### 3. Create a Test User

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d "{
    \"name\": \"Test User\",
    \"email\": \"test@example.com\",
    \"password\": \"TestPass123\"
  }"
```

## Troubleshooting

### Error: "connect ECONNREFUSED 127.0.0.1:5432"

PostgreSQL is not running.

**Solution:**

```bash
# Windows
# Check if PostgreSQL service is running in Services, or restart it

# Or via PowerShell
Get-Service -Name "postgresql*" | Start-Service
```

### Error: "password authentication failed for user 'postgres'"

Wrong password in .env

**Solution:**

1. Reset PostgreSQL password:

```bash
# Windows PowerShell (as Administrator)
pg_ctl.exe -D "C:\Program Files\PostgreSQL\15\data" restart

# Or use psql to reset password
psql -U postgres
```

2. In PostgreSQL prompt:

```sql
ALTER USER postgres WITH PASSWORD 'new_password';
\q
```

3. Update .env with new password

### Error: "database 'resource_management' does not exist"

Database not created.

**Solution:**

```bash
psql -U postgres -c "CREATE DATABASE resource_management;"
npm run db:init
```

### Error: "relation 'users' does not exist"

Tables not initialized.

**Solution:**

```bash
npm run db:init
```

### Port 5432 Already in Use

PostgreSQL port is occupied.

**Solution:**

```bash
# Find process using port 5432
Get-Process -Id (Get-NetTCPConnection -LocalPort 5432).OwningProcess

# Change PostgreSQL port or kill the process
# Or change PORT in .env to use different port
```

## Database Backup & Restore

### Backup Database

```bash
pg_dump -U postgres resource_management > backup.sql
```

### Restore Database

```bash
psql -U postgres resource_management < backup.sql
```

## Reset Everything

**Warning: This deletes all data!**

```bash
# Drop and recreate database
psql -U postgres -c "DROP DATABASE IF EXISTS resource_management;"
psql -U postgres -c "CREATE DATABASE resource_management;"

# Reinitialize
npm run db:init
```

## Database Structure

### Relationships

```
roles (1) ──────────── (N) users
  ↑
  └─── admin, manager, user

users (1) ──────────── (N) resources
users (1) ──────────── (N) bookings
resources (1) ──────── (N) bookings
```

### Default Roles

- **ID 1**: user (basic permissions)
- **ID 2**: manager (resource management)
- **ID 3**: admin (full access)

## Next Steps

1. Start the application: `npm run dev`
2. Review API documentation in README.md
3. Create test users and resources
4. Test booking creation

## Additional Resources

- PostgreSQL Documentation: https://www.postgresql.org/docs/
- Node.js pg Documentation: https://node-postgres.com/
- Express.js Guide: https://expressjs.com/

---

**Last Updated**: January 22, 2026
