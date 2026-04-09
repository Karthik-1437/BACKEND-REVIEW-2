const mysql = require('mysql2/promise');
require('dotenv').config({ path: './backend/.env' });

async function test() {
  console.log('Testing connection with:');
  console.log('Host:', process.env.DB_HOST);
  console.log('User:', process.env.DB_USER);
  console.log('Pass:', process.env.DB_PASS);
  
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASS
    });
    console.log('Success!');
    await connection.end();
  } catch (err) {
    console.error('Error code:', err.code);
    console.error('Error message:', err.message);
  }
}

test();
