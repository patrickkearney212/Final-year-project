const pool = require('./db');
const logger = require('../utils/logger');

const createTables = async () => {
  const client = await pool.connect();
  try {
    logger.info('Creating database tables...');

    // Permissions Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS permissions (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) UNIQUE NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    logger.info('Permissions table created');

    // Roles Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS roles (
        id SERIAL PRIMARY KEY,
        name VARCHAR(50) UNIQUE NOT NULL,
        description TEXT,
        is_system BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    logger.info(' Roles table created');

    // Role Permissions Junction Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS role_permissions (
        role_id INTEGER NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
        permission_id INTEGER NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (role_id, permission_id)
      );
    `);
    logger.info('✓ Role Permissions table created');

    // Users Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        is_active BOOLEAN DEFAULT true,
        last_login TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    logger.info('✓ Users table created');

    // User Roles Junction Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS user_roles (
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        role_id INTEGER NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
        assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (user_id, role_id)
      );
    `);
    logger.info(' User Roles table created');

    // User Sessions Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS user_sessions (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        token VARCHAR(500) NOT NULL,
        ip_address VARCHAR(45),
        user_agent VARCHAR(255),
        expires_at TIMESTAMP NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    logger.info('User Sessions table created');

    // Resources Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS resources (
        id SERIAL PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        description TEXT,
        status VARCHAR(50) DEFAULT 'available',
        location VARCHAR(150),
        owner_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
        specifications JSONB,
        capacity INTEGER,
        hourly_rate DECIMAL(10, 2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    logger.info(' Resources table created');

    // Resource Availability Blocks Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS resource_availability_blocks (
        id SERIAL PRIMARY KEY,
        resource_id INTEGER NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
        start_date TIMESTAMP NOT NULL,
        end_date TIMESTAMP NOT NULL,
        reason VARCHAR(255),
        created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT valid_block_dates CHECK (end_date > start_date)
      );
    `);
    logger.info(' Resource Availability Blocks table created');

    // Bookings Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS bookings (
        id SERIAL PRIMARY KEY,
        resource_id INTEGER NOT NULL REFERENCES resources(id) ON DELETE CASCADE,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        start_date TIMESTAMP NOT NULL,
        end_date TIMESTAMP NOT NULL,
        status VARCHAR(50) DEFAULT 'pending',
        total_cost DECIMAL(10, 2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT valid_dates CHECK (end_date > start_date)
      );
    `);
    logger.info(' Bookings table created');

    // Booking Status History Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS booking_status_history (
        id SERIAL PRIMARY KEY,
        booking_id INTEGER NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
        old_status VARCHAR(50),
        new_status VARCHAR(50) NOT NULL,
        changed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
        reason TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    logger.info(' Booking Status History table created');

    // Booking Notes Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS booking_notes (
        id SERIAL PRIMARY KEY,
        booking_id INTEGER NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE SET NULL,
        note TEXT NOT NULL,
        is_internal BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    logger.info(' Booking Notes table created');

    // Notifications Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS notifications (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        type VARCHAR(50) NOT NULL,
        title VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        related_entity_type VARCHAR(50),
        related_entity_id INTEGER,
        is_read BOOLEAN DEFAULT false,
        read_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    logger.info(' Notifications table created');

    // Audit Log Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS audit_log (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
        entity_type VARCHAR(50) NOT NULL,
        entity_id INTEGER NOT NULL,
        action VARCHAR(50) NOT NULL,
        old_values JSONB,
        new_values JSONB,
        ip_address VARCHAR(45),
        user_agent VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    logger.info(' Audit Log table created');

    // Create Indexes
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
      CREATE INDEX IF NOT EXISTS idx_users_is_active ON users(is_active);
      CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);
      CREATE INDEX IF NOT EXISTS idx_user_sessions_expires_at ON user_sessions(expires_at);
      CREATE INDEX IF NOT EXISTS idx_resources_owner_id ON resources(owner_id);
      CREATE INDEX IF NOT EXISTS idx_resources_status ON resources(status);
      CREATE INDEX IF NOT EXISTS idx_resource_blocks_resource_id ON resource_availability_blocks(resource_id);
      CREATE INDEX IF NOT EXISTS idx_resource_blocks_dates ON resource_availability_blocks(start_date, end_date);
      CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON bookings(user_id);
      CREATE INDEX IF NOT EXISTS idx_bookings_resource_id ON bookings(resource_id);
      CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
      CREATE INDEX IF NOT EXISTS idx_bookings_dates ON bookings(start_date, end_date);
      CREATE INDEX IF NOT EXISTS idx_booking_notes_booking_id ON booking_notes(booking_id);
      CREATE INDEX IF NOT EXISTS idx_booking_history_booking_id ON booking_status_history(booking_id);
      CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
      CREATE INDEX IF NOT EXISTS idx_notifications_is_read ON notifications(is_read);
      CREATE INDEX IF NOT EXISTS idx_audit_log_entity ON audit_log(entity_type, entity_id);
      CREATE INDEX IF NOT EXISTS idx_audit_log_user_id ON audit_log(user_id);
    `);
    logger.info('✓ Indexes created');

    // Insert default data
    await client.query(`
      INSERT INTO permissions (name, description) VALUES
        ('view_resources', 'Can view available resources'),
        ('create_bookings', 'Can create resource bookings'),
        ('view_own_bookings', 'Can view own bookings'),
        ('manage_resources', 'Can manage resources'),
        ('approve_bookings', 'Can approve booking requests'),
        ('manage_users', 'Can manage user accounts'),
        ('manage_roles', 'Can manage roles and permissions'),
        ('view_audit_log', 'Can view system audit logs'),
        ('manage_notifications', 'Can manage notifications'),
        ('admin_access', 'Full system administrator access')
      ON CONFLICT (name) DO NOTHING;
    `);
    logger.info(' Default permissions inserted');

    await client.query(`
      INSERT INTO roles (name, description, is_system) VALUES
        ('user', 'Regular user with basic permissions', true),
        ('manager', 'Manager with resource management permissions', true),
        ('admin', 'Administrator with full system access', true)
      ON CONFLICT (name) DO NOTHING;
    `);
    logger.info(' Default roles inserted');

    // Assign permissions to default roles
    await client.query(`
      INSERT INTO role_permissions (role_id, permission_id)
      SELECT r.id, p.id FROM roles r, permissions p
      WHERE r.name = 'user' AND p.name IN ('view_resources', 'create_bookings', 'view_own_bookings')
      ON CONFLICT DO NOTHING;
    `);

    await client.query(`
      INSERT INTO role_permissions (role_id, permission_id)
      SELECT r.id, p.id FROM roles r, permissions p
      WHERE r.name = 'manager' AND p.name IN ('view_resources', 'create_bookings', 'manage_resources', 'approve_bookings', 'view_own_bookings')
      ON CONFLICT DO NOTHING;
    `);

    await client.query(`
      INSERT INTO role_permissions (role_id, permission_id)
      SELECT r.id, p.id FROM roles r, permissions p
      WHERE r.name = 'admin' AND p.name IN (
        'view_resources', 'create_bookings', 'manage_resources', 'approve_bookings',
        'manage_users', 'manage_roles', 'view_audit_log', 'manage_notifications', 'admin_access'
      )
      ON CONFLICT DO NOTHING;
    `);
    logger.info(' Role permissions assigned');

    logger.info('Database initialization completed successfully!');
    return true;
  } catch (error) {
    logger.error(`Error creating tables: ${error.message}`);
    throw error;
  } finally {
    client.release();
  }
};

const dropTables = async () => {
  const client = await pool.connect();
  try {
    logger.info('Dropping all tables...');

    // Drop in reverse dependency order
    await client.query('DROP TABLE IF EXISTS audit_log CASCADE;');
    await client.query('DROP TABLE IF EXISTS notifications CASCADE;');
    await client.query('DROP TABLE IF EXISTS booking_notes CASCADE;');
    await client.query('DROP TABLE IF EXISTS booking_status_history CASCADE;');
    await client.query('DROP TABLE IF EXISTS bookings CASCADE;');
    await client.query('DROP TABLE IF EXISTS resource_availability_blocks CASCADE;');
    await client.query('DROP TABLE IF EXISTS resources CASCADE;');
    await client.query('DROP TABLE IF EXISTS user_sessions CASCADE;');
    await client.query('DROP TABLE IF EXISTS user_roles CASCADE;');
    await client.query('DROP TABLE IF EXISTS users CASCADE;');
    await client.query('DROP TABLE IF EXISTS role_permissions CASCADE;');
    await client.query('DROP TABLE IF EXISTS roles CASCADE;');
    await client.query('DROP TABLE IF EXISTS permissions CASCADE;');

    logger.info(' All tables dropped successfully');
    return true;
  } catch (error) {
    logger.error(`Error dropping tables: ${error.message}`);
    throw error;
  } finally {
    client.release();
  }
};

const resetDatabase = async () => {
  try {
    logger.info('Resetting database...');
    await dropTables();
    await createTables();
    logger.info(' Database reset completed successfully!');
    return true;
  } catch (error) {
    logger.error(`Error resetting database: ${error.message}`);
    throw error;
  }
};

// Run if executed directly
if (require.main === module) {
  const command = process.argv[2];

  if (command === 'reset') {
    resetDatabase()
      .then(() => {
        pool.end();
        process.exit(0);
      })
      .catch((err) => {
        logger.error(err.message);
        pool.end();
        process.exit(1);
      });
  } else {
    createTables()
      .then(() => {
        pool.end();
        process.exit(0);
      })
      .catch((err) => {
        logger.error(err.message);
        pool.end();
        process.exit(1);
      });
  }
}

module.exports = { createTables, dropTables, resetDatabase };
