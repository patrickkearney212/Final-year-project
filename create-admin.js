const bcrypt = require('bcrypt');
const pool = require('./config/db');
require('dotenv').config();

const createAdminUser = async () => {
  const client = await pool.connect();
  try {
    console.log('Setting up admin user...');

    const email = 'test@ul.ie';
    const password = '123';

    // Check if user already exists
    const existingUser = await client.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    let userId;

    if (existingUser.rows.length > 0) {
      userId = existingUser.rows[0].id;
      console.log(`✓ User already exists: ${email} (ID: ${userId})`);
      
      // Update password
      const passwordHash = await bcrypt.hash(password, 10);
      await client.query(
        'UPDATE users SET password_hash = $1, name = $2 WHERE id = $3',
        [passwordHash, 'test', userId]
      );
      console.log('✓ Password updated');
    } else {
      // Hash the password
      const passwordHash = await bcrypt.hash(password, 10);

      // Insert user
      const userResult = await client.query(
        'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email',
        ['test', email, passwordHash]
      );

      userId = userResult.rows[0].id;
      console.log(`✓ User created: ${userResult.rows[0].name} (${userResult.rows[0].email}) - ID: ${userId}`);
    }

    // Get admin role id
    const roleResult = await client.query(
      'SELECT id FROM roles WHERE name = $1',
      ['admin']
    );

    if (roleResult.rows.length === 0) {
      throw new Error('Admin role not found. Please run "npm run db:init" first.');
    }

    const adminRoleId = roleResult.rows[0].id;

    // Check if user already has admin role
    const roleCheck = await client.query(
      'SELECT * FROM user_roles WHERE user_id = $1 AND role_id = $2',
      [userId, adminRoleId]
    );

    if (roleCheck.rows.length === 0) {
      // Assign admin role to user
      await client.query(
        'INSERT INTO user_roles (user_id, role_id) VALUES ($1, $2)',
        [userId, adminRoleId]
      );
      console.log(`✓ Admin role assigned to user`);
    } else {
      console.log(`✓ Admin role already assigned`);
    }

    console.log('\n✅ Admin account is ready!');
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`Email:    test@ul.ie`);
    console.log(`Password: 123`);
    console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error setting up admin user:', error.message);
    process.exit(1);
  } finally {
    client.release();
  }
};

createAdminUser();
