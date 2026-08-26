import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const DB_CONFIG = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  port: Number(process.env.DB_PORT) || 3306,
  database: process.env.DB_NAME || 's40_pg2',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
};

let pool = null;

export const initDatabase = async () => {
  try {
    // 1. If connecting to a local database without database created, try creating
    if (DB_CONFIG.host === 'localhost' || DB_CONFIG.host === '127.0.0.1') {
      try {
        const rootConn = await mysql.createConnection({
          host: DB_CONFIG.host,
          user: DB_CONFIG.user,
          password: DB_CONFIG.password,
          port: DB_CONFIG.port,
        });
        await rootConn.query(
          `CREATE DATABASE IF NOT EXISTS \`${DB_CONFIG.database}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
        );
        await rootConn.end();
      } catch {
        // Continue to pool connection
      }
    }

    // 2. Initialize connection pool directly to the configured database
    pool = mysql.createPool(DB_CONFIG);

    // 3. Create users table with avatar column and unique email index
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

    // Ensure avatar column exists if table was previously created without it
    try {
      await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar LONGTEXT AFTER password`);
    } catch {
      // Column may already exist
    }

    // 4. Create transactions table with strict user isolation constraint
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

    // 5. Create budgets table with strict user isolation constraint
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

    console.log(`[MySQL Database] Successfully connected to '${DB_CONFIG.database}' on ${DB_CONFIG.host}:${DB_CONFIG.port}`);
    return pool;
  } catch (error) {
    console.error(`[MySQL Database Error] ${error.message}`);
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
