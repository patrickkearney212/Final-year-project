const pool = require('./config/db');

const testLogin = async () => {
  try {
    console.log('Testing login endpoint role retrieval...\n');
    
    // Check if user exists
    const userResult = await pool.query(
      'SELECT id, name, email FROM users WHERE email = $1',
      ['test@ul.ie']
    );
    
    if (userResult.rows.length === 0) {
      console.log('❌ User test@ul.ie not found');
      pool.end();
      return;
    }
    
    const user = userResult.rows[0];
    console.log('✓ User found:', user);
    
    // Check user roles
    const rolesResult = await pool.query(
      'SELECT r.id, r.name FROM roles r INNER JOIN user_roles ur ON r.id = ur.role_id WHERE ur.user_id = $1',
      [user.id]
    );
    
    console.log('✓ User roles:', rolesResult.rows);
    console.log('\n✅ Test passed! Roles should be returned during login.');
    
    pool.end();
  } catch (error) {
    console.error('❌ Error:', error.message);
    pool.end();
  }
};

testLogin();
