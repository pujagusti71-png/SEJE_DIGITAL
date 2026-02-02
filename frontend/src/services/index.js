import apiClient from './api';

// Auth Service
export const authService = {
  register: (name, email, password, role = 'user') =>
    apiClient.post('/auth/register', { name, email, password, role }),
  login: (email, password) =>
    apiClient.post('/auth/login', { email, password }),
  logout: () => {
    localStorage.removeItem('authToken');
  },
  isLoggedIn: () => !!localStorage.getItem('authToken'),
  getToken: () => localStorage.getItem('authToken'),
};

// User Service
export const userService = {
  listUsers: () => apiClient.get('/users'),
  createUser: (name, email, password, role = 'user') =>
    apiClient.post('/users', { name, email, password, role }),
  updateUser: (id, name, email, role) =>
    apiClient.put(`/users/${id}`, { name, email, ...(role && { role }) }),
  deleteUser: (id) => apiClient.delete(`/users/${id}`),
};

// Task Service
export const taskService = {
  listTasks: () => apiClient.get('/tasks'),
  getAvailableUsers: () => apiClient.get('/tasks/users/list'),
  createTask: (title, description, user_id) =>
    apiClient.post('/tasks', { title, description, user_id }),
  updateTaskDetail: (id, title, description, user_id) =>
    apiClient.put(`/tasks/${id}`, { title, description, user_id }),
  updateTaskStatus: (id, status) =>
    apiClient.patch(`/tasks/${id}/status`, { status }),
  deleteTask: (id) => apiClient.delete(`/tasks/${id}`),
};
