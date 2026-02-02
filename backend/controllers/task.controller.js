const pool = require('../db/pool');

// GET semua task - semua user yang login bisa melihat semua tasks
exports.getTasks = async (req, res) => {
  try {
    const query = 'SELECT t.*, u.name, u.email FROM tasks t JOIN users u ON t.user_id = u.id ORDER BY t.created_at DESC';

    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Gagal mengambil task' });
  }
};

// GET available users untuk dropdown
exports.getUsers = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email FROM users ORDER BY name ASC'
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Gagal mengambil daftar user' });
  }
};

// CREATE task baru
exports.createTask = async (req, res) => {
  const { title, description, user_id } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Title wajib diisi' });
  }

  if (!user_id) {
    return res.status(400).json({ message: 'User ID wajib diisi' });
  }

  try {
    // Verify user exists
    const userCheck = await pool.query(
      'SELECT id FROM users WHERE id = $1',
      [user_id]
    );

    if (userCheck.rows.length === 0) {
      return res.status(404).json({ message: 'User tidak ditemukan' });
    }

    const result = await pool.query(
      'INSERT INTO tasks (title, description, user_id) VALUES ($1, $2, $3) RETURNING *',
      [title, description, user_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Gagal membuat task' });
  }
};

// UPDATE detail task (title, description, user_id)
exports.updateTaskDetail = async (req, res) => {
  const { id } = req.params;
  const { title, description, user_id } = req.body;

  if (!title && !description && !user_id) {
    return res.status(400).json({ message: 'Minimal salah satu field (title, description, atau user_id) harus diubah' });
  }

  try {
    // Get current task
    const taskCheck = await pool.query(
      'SELECT * FROM tasks WHERE id = $1',
      [id]
    );

    if (taskCheck.rows.length === 0) {
      return res.status(404).json({ message: 'Task tidak ditemukan' });
    }

    const currentTask = taskCheck.rows[0];
    const updateTitle = title || currentTask.title;
    const updateDescription = description || currentTask.description;
    const updateUserId = user_id || currentTask.user_id;

    // Verify user exists if reassigning
    if (user_id && user_id !== currentTask.user_id) {
      const userCheck = await pool.query(
        'SELECT id FROM users WHERE id = $1',
        [user_id]
      );

      if (userCheck.rows.length === 0) {
        return res.status(404).json({ message: 'User tidak ditemukan' });
      }
    }

    const result = await pool.query(
      'UPDATE tasks SET title = $1, description = $2, user_id = $3, updated_at = NOW() WHERE id = $4 RETURNING *',
      [updateTitle, updateDescription, updateUserId, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Gagal mengubah task' });
  }
};

// UPDATE status task
exports.updateTaskStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const userId = req.user.id;
  const userRole = req.user.role;

  const validStatuses = ['pending', 'in_progress', 'completed'];

  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({ 
      message: `Status harus salah satu dari: ${validStatuses.join(', ')}` 
    });
  }

  try {
    const taskCheck = await pool.query(
      'SELECT id, user_id FROM tasks WHERE id = $1',
      [id]
    );

    if (taskCheck.rows.length === 0) {
      return res.status(404).json({ message: 'Task tidak ditemukan' });
    }

    const task = taskCheck.rows[0];

    // Check: hanya admin atau owner yang bisa ubah status
    if (userRole !== 'admin' && task.user_id !== userId) {
      return res.status(403).json({ message: 'Anda hanya bisa mengubah status task Anda sendiri' });
    }

    const result = await pool.query(
      'UPDATE tasks SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
      [status, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Gagal mengubah status task' });
  }
};

// DELETE task
exports.deleteTask = async (req, res) => {
  const { id } = req.params;

  try {
    const taskCheck = await pool.query(
      'SELECT id FROM tasks WHERE id = $1',
      [id]
    );

    if (taskCheck.rows.length === 0) {
      return res.status(404).json({ message: 'Task tidak ditemukan' });
    }

    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 RETURNING id, title, user_id',
      [id]
    );

    res.json({ message: 'Task berhasil dihapus', task: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Gagal menghapus task' });
  }
};
