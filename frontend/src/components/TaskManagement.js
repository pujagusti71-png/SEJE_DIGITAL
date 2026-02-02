import React, { useState, useEffect } from 'react';
import { taskService } from '../services';
import './TaskManagement.css';

export default function TaskManagement() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    user_id: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');
  
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
  const isAdmin = currentUser.role === 'admin';

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await taskService.listTasks();
      const sortedTasks = response.data.sort((a, b) => b.id - a.id);
      setTasks(sortedTasks);
      setError('');
    } catch (err) {
      setError('Gagal mengambil daftar task');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await taskService.getAvailableUsers();
      setUsers(response.data);
    } catch (err) {
      setError('Gagal mengambil daftar user');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (editingTask) {
        await taskService.updateTaskDetail(editingTask.id, formData.title, formData.description, formData.user_id);
        setSuccess('Task berhasil diubah');
      } else {
        if (!formData.user_id) {
          setError('User wajib dipilih');
          return;
        }
        await taskService.createTask(formData.title, formData.description, formData.user_id);
        setSuccess('Task berhasil dibuat');
      }
      setFormData({ title: '', description: '', user_id: '' });
      setEditingTask(null);
      setShowForm(false);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menyimpan task');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await taskService.updateTaskStatus(taskId, newStatus);
      setSuccess('Status task berhasil diubah');
      fetchTasks();
    } catch (err) {
      setError('Gagal mengubah status task');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus task ini?')) {
      try {
        await taskService.deleteTask(id);
        setSuccess('Task berhasil dihapus');
        fetchTasks();
      } catch (err) {
        setError('Gagal menghapus task');
      }
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description || '',
      user_id: task.user_id,
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingTask(null);
    setFormData({ title: '', description: '', user_id: '' });
    setShowForm(false);
    setError('');
  };

  const filteredTasks = filterStatus
    ? tasks.filter((task) => task.status === filterStatus)
    : tasks;

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="task-management">
      <div className="header">
        <h2>Manajemen Task</h2>
        {!showForm && isAdmin && (
          <button onClick={() => setShowForm(true)} className="btn-add">
            + Tambah Task
          </button>
        )}
      </div>

      {!isAdmin && (
        <div className="alert alert-info">
          Anda memiliki role <strong>{currentUser.role}</strong>. Hanya admin yang dapat membuat task baru.
        </div>
      )}

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm && isAdmin && (
        <div className="form-section">
          <h3>{editingTask ? 'Edit Task' : 'Tambah Task Baru'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Judul Task:</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Deskripsi:</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows="4"
              ></textarea>
            </div>
            <div className="form-group">
              <label>Assign ke User:</label>
              <select
                value={formData.user_id}
                onChange={(e) => setFormData({ ...formData, user_id: e.target.value })}
                disabled={!!editingTask && !isAdmin}
                required
              >
                <option value="">-- Pilih User --</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name} ({user.email})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-submit">
                {editingTask ? 'Update' : 'Tambah'}
              </button>
              <button type="button" onClick={handleCancel} className="btn-cancel">
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="filter-section">
        <label htmlFor="status-filter">Filter Status:</label>
        <select
          id="status-filter"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="">Semua Status</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="task-grid">
        {filteredTasks.map((task) => (
          <div key={task.id} className="task-card">
            <div className="task-header">
              <h4>{task.title}</h4>
              <span className={`status-badge status-${task.status}`}>
                {task.status.replace('_', ' ').toUpperCase()}
              </span>
            </div>
            <p className="task-description">{task.description || 'No description'}</p>
            <div className="task-meta">
              <small>User ID: {task.user_id}</small>
              <small>Created: {new Date(task.created_at).toLocaleDateString()}</small>
            </div>
            <div className="task-actions">
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(task.id, e.target.value)}
                className="status-select"
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <button
                onClick={() => handleEdit(task)}
                className="btn-edit"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(task.id)}
                className="btn-delete"
              >
                Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <p className="no-tasks">Tidak ada task dengan status yang dipilih</p>
      )}
    </div>
  );
}
