import React, { useState, useEffect } from 'react';
import { userService } from '../services';
import './UserManagement.css';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await userService.listUsers();
      const sortedUsers = response.data.sort((a, b) => b.id - a.id);
      setUsers(sortedUsers);
      setError('');
    } catch (err) {
      setError('Gagal mengambil daftar user');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (editingUser) {
        await userService.updateUser(editingUser.id, formData.name, formData.email, formData.role);
        setSuccess('User berhasil diubah');
      } else {
        if (!formData.password) {
          setError('Password wajib diisi untuk user baru');
          return;
        }
        await userService.createUser(formData.name, formData.email, formData.password, formData.role);
        setSuccess('User berhasil dibuat');
      }
      setFormData({ name: '', email: '', password: '', role: 'user' });
      setEditingUser(null);
      setShowForm(false);
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menyimpan user');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus user ini?')) {
      try {
        await userService.deleteUser(id);
        setSuccess('User berhasil dihapus');
        fetchUsers();
      } catch (err) {
        setError('Gagal menghapus user');
      }
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      password: '',
      role: user.role,
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingUser(null);
    setFormData({ name: '', email: '', password: '', role: 'user' });
    setShowForm(false);
    setError('');
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="user-management">
      <div className="header">
        <h2>Manajemen User</h2>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-add">
            + Tambah User
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm && (
        <div className="form-section">
          <h3>{editingUser ? 'Edit User' : 'Tambah User Baru'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nama:</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            {!editingUser && (
              <div className="form-group">
                <label>Password:</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required={!editingUser}
                />
              </div>
            )}
            <div className="form-group">
              <label>Role:</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-submit">
                {editingUser ? 'Update' : 'Tambah'}
              </button>
              <button type="button" onClick={handleCancel} className="btn-cancel">
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Email</th>
            <th>Role</th>
            <th>Dibuat</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td><span className={`role-badge role-${user.role}`}>{user.role}</span></td>
              <td>{new Date(user.created_at).toLocaleDateString()}</td>
              <td>
                <button
                  onClick={() => handleEdit(user)}
                  className="btn-edit"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  className="btn-delete"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
