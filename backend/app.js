require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const taskRoutes = require('./routes/task.routes');
const pool = require('./db/pool');

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);

// test route
app.get('/', (req, res) => {
  res.send('BFF Task Manager API running');
});

// OPTIONAL: test DB (boleh hapus nanti)
pool.query('SELECT NOW()', (err, result) => {
  if (err) {
    console.error('DB error', err);
  } else {
    console.log('DB connected at:', result.rows[0].now);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
