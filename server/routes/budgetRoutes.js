import express from 'express';
import { randomUUID } from 'crypto';
import getPool from '../database.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

// Get user budgets from MySQL
router.get('/', async (req, res) => {
  try {
    const pool = getPool();
    const [budgets] = await pool.query('SELECT * FROM budgets WHERE userId = ? ORDER BY createdAt DESC', [
      req.user.id,
    ]);
    res.json({ budgets });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch budgets from MySQL.' });
  }
});

// Add user budget to MySQL
router.post('/', async (req, res) => {
  try {
    const { category, allocated, period, color } = req.body;

    if (!category || !allocated) {
      return res.status(400).json({ error: 'Category and allocated limit are required.' });
    }

    const budgetId = `b_${randomUUID().slice(0, 10)}`;
    const createdAt = new Date().toISOString().slice(0, 19).replace('T', ' ');

    const pool = getPool();
    await pool.query(
      `INSERT INTO budgets (id, userId, category, allocated, period, color, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        budgetId,
        req.user.id,
        category,
        Number(allocated),
        period || 'Monthly',
        color || '#6366f1',
        createdAt,
      ]
    );

    const [rows] = await pool.query('SELECT * FROM budgets WHERE id = ?', [budgetId]);
    res.status(201).json({ budget: rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create budget in MySQL.' });
  }
});

// Delete budget from MySQL
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = getPool();
    const [result] = await pool.query('DELETE FROM budgets WHERE id = ? AND userId = ?', [id, req.user.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Budget not found.' });
    }

    res.json({ message: 'Budget deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete budget from MySQL.' });
  }
});

export default router;
