const http = require('http');

const loginData = JSON.stringify({
  email: 'test@ul.ie',
  password: '123'
});

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/users/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': loginData.length
  }
};

const req = http.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    console.log('\n📋 Login Response Status:', res.statusCode);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    try {
      const parsed = JSON.parse(data);
      console.log(JSON.stringify(parsed, null, 2));
      
      if (parsed.data && parsed.data.roles) {
        console.log('\n✅ LOGIN RESPONSE INCLUDES ROLES:');
        console.log('   Roles:', parsed.data.roles);
      } else {
        console.log('\n❌ WARNING: Roles not found in response!');
        console.log('   Expected: data.roles to be an array');
      }
    } catch (e) {
      console.log('Raw response:', data);
    }
    process.exit(0);
  });
});

req.on('error', (error) => {
  console.error('❌ Request failed:', error.message);
  console.log('\n⚠️  Make sure backend is running: npm run dev');
  process.exit(1);
});

console.log('🔍 Testing login endpoint...');
console.log('POST http://localhost:3000/api/users/login');
console.log('Body:', loginData);

req.write(loginData);
req.end();
