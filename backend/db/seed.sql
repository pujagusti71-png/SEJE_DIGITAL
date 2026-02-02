-- Insert dummy users (password: 123456)
INSERT INTO users (name, email, password, role) VALUES
('John Doe', 'john@example.com', '$2b$10$E5lBFCSg7jkw2sqSEpg6rem24rmKfDlu2Nk98WvXENyRU8fgN9rSm', 'admin'),
('Jane Smith', 'jane@example.com', '$2b$10$E5lBFCSg7jkw2sqSEpg6rem24rmKfDlu2Nk98WvXENyRU8fgN9rSm', 'user'),
('Bob Johnson', 'bob@example.com', '$2b$10$E5lBFCSg7jkw2sqSEpg6rem24rmKfDlu2Nk98WvXENyRU8fgN9rSm', 'user'),
('Alice Williams', 'alice@example.com', '$2b$10$E5lBFCSg7jkw2sqSEpg6rem24rmKfDlu2Nk98WvXENyRU8fgN9rSm', 'user');

-- Insert dummy tasks
INSERT INTO tasks (title, description, status, user_id) VALUES
-- Tasks for John Doe (user_id = 1)
('Design Homepage', 'Create a modern and responsive homepage design', 'completed', 1),
('Setup Database', 'Initialize PostgreSQL database with tables', 'completed', 1),
('API Documentation', 'Write comprehensive API documentation', 'in_progress', 1),
('User Authentication', 'Implement JWT authentication system', 'pending', 1),

-- Tasks for Jane Smith (user_id = 2)
('Frontend Components', 'Build React components for task management', 'in_progress', 2),
('Unit Tests', 'Write unit tests for API endpoints', 'pending', 2),
('Bug Fixes', 'Fix reported bugs from testing', 'pending', 2),

-- Tasks for Bob Johnson (user_id = 3)
('Database Optimization', 'Optimize database queries for performance', 'in_progress', 3),
('Add Validation', 'Implement input validation on API', 'pending', 3),

-- Tasks for Alice Williams (user_id = 4)
('CSS Styling', 'Apply consistent styling across application', 'completed', 4),
('Deploy to Server', 'Deploy application to production', 'pending', 4),
('User Testing', 'Conduct user testing and gather feedback', 'in_progress', 4);
