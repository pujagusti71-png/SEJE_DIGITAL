const bcrypt = require('bcryptjs');
const pool = require('./db/pool');

const hashedPassword = bcrypt.hashSync('123456', 10);

pool.query(
  'UPDATE users SET password = $1 WHERE email = $2',
  [hashedPassword, 'john@example.com'],
  (err, result) => {
    if (err) {
      console.error('Error updating password:', err);
    } else {
      console.log('Password updated for john@example.com');
      console.log('You can now login with email: john@example.com and password: 123456');
    }
    process.exit();
  }
);
