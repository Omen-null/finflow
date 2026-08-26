import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { initDatabase, getPool } from './database.js';
import authRoutes from './routes/authRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import budgetRoutes from './routes/budgetRoutes.js';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Parsing Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Initialize MySQL database from .env
initDatabase();

// System Status & Health Endpoint
app.get('/api/system/status', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT DATABASE() AS currentDb, VERSION() AS version');
    res.json({
      connected: true,
      database: rows[0]?.currentDb || process.env.DB_NAME || 's40_pg2',
      version: rows[0]?.version || '',
      host: process.env.DB_HOST || 'db.noctiscloud.com',
      port: process.env.DB_PORT || 3306,
      security: 'Bcrypt + JWT Isolated',
    });
  } catch (err) {
    res.json({
      connected: false,
      database: process.env.DB_NAME || 's40_pg2',
      error: err.message,
      host: process.env.DB_HOST || 'db.noctiscloud.com',
      port: process.env.DB_PORT || 3306,
    });
  }
});

// REST API Routes
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/budgets', budgetRoutes);

// Serve frontend static assets from dist
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// SPA Fallback
app.use((req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`[FinFlow Server] Full-Stack Unified Application running on http://localhost:${PORT}`);
  console.log(`[FinFlow Server] Connected to MySQL database '${process.env.DB_NAME || 's40_pg2'}' @ ${process.env.DB_HOST || 'db.noctiscloud.com'}`);
});
