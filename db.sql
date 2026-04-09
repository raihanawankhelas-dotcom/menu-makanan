-- SQL schema for bookings table
-- Create database (if not exists) and table
CREATE DATABASE IF NOT EXISTS rumah_sate DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE rumah_sate;

CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  email VARCHAR(200) NOT NULL,
  datetime DATETIME NOT NULL,
  people INT NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
