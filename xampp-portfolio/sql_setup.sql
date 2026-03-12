-- SQL Setup Portfolio DB
CREATE DATABASE IF NOT EXISTS `portfolio` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `portfolio`;

-- Table messages contact
CREATE TABLE IF NOT EXISTS `messages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `message` TEXT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table projects
CREATE TABLE IF NOT EXISTS `projects` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(200) NOT NULL,
  `description` TEXT,
  `tech` VARCHAR(200),
  `github` VARCHAR(200),
  `image` VARCHAR(200) DEFAULT 'placeholder.jpg',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table comments
CREATE TABLE IF NOT EXISTS `comments` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `comment` TEXT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table stats
CREATE TABLE IF NOT EXISTS `stats` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `visitors` INT DEFAULT 0,
  `messages_count` INT DEFAULT 0,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample projects
INSERT INTO `projects` (`title`, `description`, `tech`, `github`) VALUES
('JVJ Site Web', 'Site groupe chrétien: pentest sécurité + dev web.', 'HTML/CSS/JS/PHP', 'https://github.com/johnpembi-lgtm'),
('Scanner Ports Python', 'Scanner réseau basique explication ports.', 'Python/Socket', 'https://github.com/johnpembi-lgtm'),
('Lab Kali Linux', 'Lab cyber: Wireshark/SQLi/MITM.', 'Kali Linux', 'https://github.com/johnpembi-lgtm');

-- Insert sample comment
INSERT INTO `comments` (`name`, `comment`) VALUES ('Admin', 'Portfolio prêt !');

-- Initial stats
INSERT INTO `stats` (`visitors`) VALUES (1);

