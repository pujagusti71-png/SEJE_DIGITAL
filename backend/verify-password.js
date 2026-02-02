const pool = require('./db/pool');

pool.query(
  'SELECT id, email, role, password FROM users WHERE email = $1',
  ['admin.test@mail.com'],
  (err, result) => {
    if (err) {
      console.error(err);
    } else {
      const user = result.rows[0];
      console.log('Email:', user.email);
      console.log('Role:', user.role);
      console.log('Password is hashed:', user.password.startsWith('$2b'));
    }
    process.exit();
  }
);
