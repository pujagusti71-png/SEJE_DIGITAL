-- Truncate tables to reset auto-increment
TRUNCATE TABLE tasks CASCADE;
TRUNCATE TABLE users CASCADE;

-- Restart sequences from 1
ALTER SEQUENCE users_id_seq RESTART WITH 1;
ALTER SEQUENCE tasks_id_seq RESTART WITH 1;

SELECT 'Database reset successfully - IDs will start from 1' as status;
