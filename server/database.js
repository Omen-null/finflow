import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const DB_CONFIG = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  port: Number(process.env.DB_PORT) || 3306,
  database: process.env.DB_NAME || 'finflow_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

let pool = null;

export const initDatabase = async () => {
  try {
    // 1. Connect without database first to ensure database exists
    const initialConnection = await mysql.createConnection({
      host: DB_CONFIG.host,
      user: DB_CONFIG.user,
      password: DB_CONFIG.password,
      port: DB_CONFIG.port,
    });

    await initialConnection.query(
      `CREATE DATABASE IF NOT EXISTS \`${DB_CONFIG.database}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await initialConnection.end();

    // 2. Initialize connection pool
    pool = mysql.createPool(DB_CONFIG);

    // 3. Create tables if they do not exist
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(64) NOT NULL PRIMARY KEY,
        name VARCHAR(120) NOT NULL,
        email VARCHAR(191) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_users_email (email)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS transactions (
        id VARCHAR(64) NOT NULL PRIMARY KEY,
        userId VARCHAR(64) NOT NULL,
        title VARCHAR(255) NOT NULL,
        category VARCHAR(100) NOT NULL,
        amount DECIMAL(12, 2) NOT NULL,
        type ENUM('income', 'expense') NOT NULL,
        date DATE NOT NULL,
        status VARCHAR(50) DEFAULT 'completed',
        paymentMethod VARCHAR(100) DEFAULT 'Credit Card',
        notes TEXT,
        createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_tx_userId (userId),
        INDEX idx_tx_date (date),
        CONSTRAINT fk_transactions_user FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS budgets (
        id VARCHAR(64) NOT NULL PRIMARY KEY,
        userId VARCHAR(64) NOT NULL,
        category VARCHAR(100) NOT NULL,
        allocated DECIMAL(12, 2) NOT NULL,
        period VARCHAR(50) DEFAULT 'Monthly',
        color VARCHAR(30) DEFAULT '#6366f1',
        createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_budget_userId (userId),
        CONSTRAINT fk_budgets_user FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    console.log(`[Database] MySQL Database '${DB_CONFIG.database}' connected and initialized successfully.`);
    return pool;
  } catch (error) {
    console.error('[Database Warning] MySQL Connection:', error.message);
    console.log('[Database Info] Ensure MySQL service is running on port 3306 and check credentials in .env');
    // Still create pool so endpoints return clear database connection status
    pool = mysql.createPool(DB_CONFIG);
    return pool;
  }
};

export const getPool = () => {
  if (!pool) {
    pool = mysql.createPool(DB_CONFIG);
  }
  return pool;
};

export default getPool;
