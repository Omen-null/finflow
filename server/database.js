import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

export const getDbConfig = () => ({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  port: Number(process.env.DB_PORT) || 3306,
  database: process.env.DB_NAME || 'finflow_db',
  waitForConnections: true,
  connectionLimit: 15,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
});

let pool = null;

/**
 * Automatically initializes database connection and creates required tables
 * Works with any MySQL database configured in .env (Local / Cloud / Remote)
 */
export const initDatabase = async () => {
  const config = getDbConfig();

  try {
    // 1. Attempt to create the database if connecting with administrative privileges
    try {
      const rootConn = await mysql.createConnection({
        host: config.host,
        user: config.user,
        password: config.password,
        port: config.port,
      });
      await rootConn.query(
        `CREATE DATABASE IF NOT EXISTS \`${config.database}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
      );
      await rootConn.end();
    } catch {
      // Cloud databases with pre-assigned names may disallow root CREATE DATABASE, which is normal
    }

    // 2. Initialize connection pool to the specified database
    pool = mysql.createPool(config);

    // 3. Auto-create 'users' table if not exists
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(64) NOT NULL PRIMARY KEY,
        name VARCHAR(120) NOT NULL,
        email VARCHAR(191) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        avatar LONGTEXT,
        createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_users_email (email)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    // Ensure avatar column is present
    try {
      await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar LONGTEXT AFTER password`);
    } catch {
      // Column exists
    }

    // 4. Auto-create 'transactions' table with user isolation foreign key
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

    // 5. Auto-create 'budgets' table with user isolation foreign key
    await pool.query(`
      CREATE TABLE IF NOT EXISTS budgets (
        id VARCHAR(64) NOT NULL PRIMARY KEY,
        userId VARCHAR(64) NOT NULL,
        category VARCHAR(100) NOT NULL,
        allocated DECIMAL(12, 2) NOT NULL,
        period VARCHAR(50) DEFAULT 'Monthly',
        color VARCHAR(30) DEFAULT '#0F0E0D',
        createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_budget_userId (userId),
        CONSTRAINT fk_budgets_user FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    console.log(`[MySQL Database] Successfully connected to '${config.database}' on ${config.host}:${config.port}`);
    console.log(`[MySQL Schema] All database tables (users, transactions, budgets) verified & ready.`);
    return pool;
  } catch (error) {
    console.error(`[MySQL Database Error] ${error.message}`);
    pool = mysql.createPool(config);
    return pool;
  }
};

export const getPool = () => {
  if (!pool) {
    pool = mysql.createPool(getDbConfig());
  }
  return pool;
};

export default getPool;
