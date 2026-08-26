import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { initDatabase } from './database.js';
import authRoutes from './routes/authRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';
import budgetRoutes from './routes/budgetRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize MySQL database
initDatabase();

// Backend API Routes
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/budgets', budgetRoutes);

// System & Database Health check endpoint
app.get('/api/system/status', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT DATABASE() AS currentDb, VERSION() AS version');
    res.json({
      connected: true,
      database: rows[0]?.currentDb || process.env.DB_NAME || 'finflow_db',
      version: rows[0]?.version || '',
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 3306,
    });
  } catch (err) {
    res.json({
      connected: false,
      database: process.env.DB_NAME || 'finflow_db',
      error: err.message,
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || 3306,
    });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Serve frontend static assets from dist
const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// SPA Fallback: Send index.html for any client navigation route
app.use((req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`[Server] FinFlow Unified Full-Stack Server running on http://localhost:${PORT}`);
});
