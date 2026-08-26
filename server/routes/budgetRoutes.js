import express from 'express';
import { getPool } from '../database.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All budget routes are strictly user-isolated
router.use(authenticate);

// 1. Get all budgets for current authenticated user
router.get('/', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM budgets WHERE userId = ? ORDER BY createdAt DESC', [req.user.id]);
    res.json({ budgets: rows });
  } catch (error) {
    console.error('[Budgets GET Error]', error);
    res.status(500).json({ error: 'Failed to fetch budgets: ' + error.message });
  }
});

// 2. Create budget for current authenticated user
router.post('/', async (req, res) => {
  try {
    const { category, allocated, period, color } = req.body;

    if (!category || allocated === undefined) {
      return res.status(400).json({ error: 'Please provide category and budget limit.' });
    }

    const budgetId = `bg_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const pool = getPool();

    await pool.query(
      'INSERT INTO budgets (id, userId, category, allocated, period, color, createdAt) VALUES (?, ?, ?, ?, ?, ?, NOW())',
      [budgetId, req.user.id, category, Number(allocated), period || 'Monthly', color || '#0F0E0D']
    );

    const [createdRows] = await pool.query('SELECT * FROM budgets WHERE id = ?', [budgetId]);
    res.status(201).json({ budget: createdRows[0], message: 'Budget limit saved successfully.' });
  } catch (error) {
    console.error('[Budgets POST Error]', error);
    res.status(500).json({ error: 'Failed to save budget: ' + error.message });
  }
});

// 3. Delete budget (User isolation verified)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = getPool();

    const [result] = await pool.query('DELETE FROM budgets WHERE id = ? AND userId = ?', [id, req.user.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Budget not found or access denied.' });
    }

    res.json({ success: true, message: 'Budget deleted successfully.' });
  } catch (error) {
    console.error('[Budgets DELETE Error]', error);
    res.status(500).json({ error: 'Failed to delete budget: ' + error.message });
  }
});

export default router;
