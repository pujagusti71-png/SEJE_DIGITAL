-- Renumber users dan tasks untuk menghilangkan gap
-- PERHATIAN: Backup database terlebih dahulu!

-- Disable constraints temporarily
ALTER TABLE tasks DISABLE TRIGGER ALL;

-- Renumber users
WITH new_ids AS (
  SELECT 
    id,
    ROW_NUMBER() OVER (ORDER BY id) as new_id
  FROM users
)
UPDATE users
SET id = new_ids.new_id
FROM new_ids
WHERE users.id = new_ids.id;

-- Renumber tasks
WITH new_ids AS (
  SELECT 
    id,
    ROW_NUMBER() OVER (ORDER BY id) as new_id
  FROM tasks
)
UPDATE tasks
SET id = new_ids.new_id
FROM new_ids
WHERE tasks.id = new_ids.id;

-- Re-enable constraints
ALTER TABLE tasks ENABLE TRIGGER ALL;

-- Reset sequences
SELECT setval('users_id_seq', (SELECT MAX(id) FROM users));
SELECT setval('tasks_id_seq', (SELECT MAX(id) FROM tasks));
