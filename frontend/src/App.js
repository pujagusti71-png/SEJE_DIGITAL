import React, { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import UserManagement from './components/UserManagement';
import TaskManagement from './components/TaskManagement';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('tasks');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser && localStorage.getItem('authToken')) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('tasks');
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setUser(null);
    setCurrentPage('tasks');
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="nav-title">Task Manager</h1>
          <ul className="nav-menu">
            <li>
              <button
                className={currentPage === 'tasks' ? 'active' : ''}
                onClick={() => setCurrentPage('tasks')}
              >
                Tasks
              </button>
            </li>
            <li>
              <button
                className={currentPage === 'users' ? 'active' : ''}
                onClick={() => setCurrentPage('users')}
              >
                Users
              </button>
            </li>
            <li className="user-info">
              <div className="user-details">
                <span className="user-name">{user.name}</span>
                <span className="user-role">{user.role}</span>
              </div>
              <button onClick={handleLogout} className="btn-logout">
                Logout
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <main className="main-content">
        {currentPage === 'tasks' && <TaskManagement />}
        {currentPage === 'users' && <UserManagement />}
      </main>
    </div>
  );
}

export default App;
