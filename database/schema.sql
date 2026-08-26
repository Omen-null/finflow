-- FinFlow MySQL Database Schema
-- Compatible with MySQL 8.0+, MariaDB, phpMyAdmin, and Cloud MySQL Hosts (e.g. NoctisCloud)

CREATE DATABASE IF NOT EXISTS `finflow_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `finflow_db`;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS `users` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(191) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Transactions Table
CREATE TABLE IF NOT EXISTS `transactions` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `userId` VARCHAR(64) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `amount` DECIMAL(12, 2) NOT NULL,
  `type` ENUM('income', 'expense') NOT NULL,
  `date` DATE NOT NULL,
  `status` VARCHAR(50) DEFAULT 'completed',
  `paymentMethod` VARCHAR(100) DEFAULT 'Credit Card',
  `notes` TEXT,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_tx_userId` (`userId`),
  INDEX `idx_tx_date` (`date`),
  CONSTRAINT `fk_transactions_user` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Budgets Table
CREATE TABLE IF NOT EXISTS `budgets` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `userId` VARCHAR(64) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `allocated` DECIMAL(12, 2) NOT NULL,
  `period` VARCHAR(50) DEFAULT 'Monthly',
  `color` VARCHAR(30) DEFAULT '#0F0E0D',
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_budget_userId` (`userId`),
  CONSTRAINT `fk_budgets_user` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
