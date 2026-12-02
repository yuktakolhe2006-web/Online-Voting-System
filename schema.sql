CREATE DATABASE IF NOT EXISTS electionhub
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE electionhub;

-- Stores the existing ElectionHub application's JSON data without
-- changing its current JavaScript data structures.
CREATE TABLE IF NOT EXISTS app_state (
    data_key VARCHAR(40) PRIMARY KEY,
    data_value JSON NOT NULL,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
      ON UPDATE CURRENT_TIMESTAMP
);
