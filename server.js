import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 2525;
const distPath = path.join(__dirname, 'dist');
const indexPath = path.join(distPath, 'index.html');

console.log('====================================================');
console.log('🚀 FinFlow Enterprise Full-Stack Server Starting...');
console.log('====================================================');

// 1. Auto-build frontend bundle if dist is missing
if (!fs.existsSync(distPath) || !fs.existsSync(indexPath)) {
  console.log('📦 Production frontend build not found. Building Vite assets...');
  try {
    execSync('npm run build', { stdio: 'inherit', cwd: __dirname });
    console.log('✅ Vite frontend build completed successfully!');
  } catch (err) {
    console.error('❌ Build failed:', err.message);
  }
}

// 2. Import database and route modules
import { initDatabase, getPool } from './server/database.js';
import authRoutes from './server/routes/authRoutes.js';
import transactionRoutes from './server/routes/transactionRoutes.js';
import budgetRoutes from './server/routes/budgetRoutes.js';

const app = express();

// Security and body parser middleware
app.use(cors());
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Initialize MySQL database dynamically from .env
initDatabase()
  .then(() => {
    console.log(`📡 Connected to MySQL DB: "${process.env.DB_NAME || 's40_pg2'}" on ${process.env.DB_HOST || 'db.noctiscloud.com'}:${process.env.DB_PORT || 3306}`);
  })
  .catch((err) => {
    console.warn(`⚠️ MySQL Connection Warning: ${err.message}`);
  });

// System Health & Diagnostics Endpoint
app.get('/api/system/status', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT DATABASE() AS currentDb, VERSION() AS version');
    res.json({
      connected: true,
      database: rows[0]?.currentDb || process.env.DB_NAME || 's40_pg2',
      version: rows[0]?.version || '',
      host: process.env.DB_HOST || 'db.noctiscloud.com',
      port: Number(process.env.DB_PORT) || 3306,
      security: 'Bcrypt + JWT Isolated',
    });
  } catch (err) {
    res.json({
      connected: false,
      database: process.env.DB_NAME || 's40_pg2',
      error: err.message,
      host: process.env.DB_HOST || 'db.noctiscloud.com',
      port: Number(process.env.DB_PORT) || 3306,
    });
  }
});

// REST API Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/budgets', budgetRoutes);

// Serve static frontend from dist
app.use(express.static(distPath));

// Single-Page Application (SPA) Fallback
app.use((req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// Start unified server on Port 2525
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n====================================================`);
  console.log(`🎉 FinFlow FULL APPLICATION IS LIVE ON PORT ${PORT}!`);
  console.log(`👉 Open in browser: http://localhost:${PORT}`);
  console.log(`👉 Database: MySQL (${process.env.DB_NAME || 's40_pg2'}) @ ${process.env.DB_HOST || 'db.noctiscloud.com'}`);
  console.log(`====================================================\n`);
});
