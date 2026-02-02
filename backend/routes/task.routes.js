const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const adminMiddleware = require('../middleware/admin.middleware');
const taskController = require('../controllers/task.controller');

// Public route - get available users for dropdown
router.get('/users/list', taskController.getUsers);

// Protected routes - semua user bisa view tasks
router.get('/', authMiddleware, taskController.getTasks);

// Admin only routes - hanya admin yang bisa create, edit, delete
router.post('/', authMiddleware, adminMiddleware, taskController.createTask);
router.put('/:id', authMiddleware, adminMiddleware, taskController.updateTaskDetail);
router.delete('/:id', authMiddleware, adminMiddleware, taskController.deleteTask);

// Status update - admin atau owner user bisa ubah
router.patch('/:id/status', authMiddleware, taskController.updateTaskStatus);

module.exports = router;
