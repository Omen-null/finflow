import express from 'express';
import { randomUUID } from 'crypto';
import getPool from '../database.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

// Get all transactions for the logged-in user
router.get('/', async (req, res) => {
  try {
    const pool = getPool();
    const [transactions] = await pool.query(
      'SELECT * FROM transactions WHERE userId = ? ORDER BY date DESC, createdAt DESC',
      [req.user.id]
    );
    res.json({ transactions });
  } catch (err) {
    console.error('MySQL fetch transactions error:', err);
    res.status(500).json({ error: 'Failed to fetch transactions from MySQL.' });
  }
});

// Add new transaction
router.post('/', async (req, res) => {
  try {
    const { title, category, amount, type, date, paymentMethod, notes } = req.body;

    if (!title || amount === undefined || !type || !date) {
      return res.status(400).json({ error: 'Title, amount, type, and date are required.' });
    }

    const txId = `tx_${randomUUID().slice(0, 10)}`;
    const parsedAmount = type === 'expense' ? -Math.abs(Number(amount)) : Math.abs(Number(amount));
    const createdAt = new Date().toISOString().slice(0, 19).replace('T', ' ');

    const pool = getPool();
    await pool.query(
      `INSERT INTO transactions (id, userId, title, category, amount, type, date, status, paymentMethod, notes, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        txId,
        req.user.id,
        title.trim(),
        category || 'Other',
        parsedAmount,
        type,
        date,
        'completed',
        paymentMethod || 'Credit Card',
        notes ? notes.trim() : '',
        createdAt,
      ]
    );

    const [rows] = await pool.query('SELECT * FROM transactions WHERE id = ?', [txId]);
    res.status(201).json({ transaction: rows[0] });
  } catch (err) {
    console.error('MySQL add transaction error:', err);
    res.status(500).json({ error: 'Failed to create transaction in MySQL.' });
  }
});

// Update transaction
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, amount, type, date, paymentMethod, notes } = req.body;

    const pool = getPool();
    const [existingRows] = await pool.query('SELECT * FROM transactions WHERE id = ? AND userId = ?', [
      id,
      req.user.id,
    ]);

    if (existingRows.length === 0) {
      return res.status(404).json({ error: 'Transaction not found.' });
    }

    const existing = existingRows[0];
    const parsedAmount = type === 'expense' ? -Math.abs(Number(amount)) : Math.abs(Number(amount));

    await pool.query(
      `UPDATE transactions
       SET title = ?, category = ?, amount = ?, type = ?, date = ?, paymentMethod = ?, notes = ?
       WHERE id = ? AND userId = ?`,
      [
        title ? title.trim() : existing.title,
        category || existing.category,
        parsedAmount,
        type || existing.type,
        date || existing.date,
        paymentMethod || existing.paymentMethod,
        notes !== undefined ? notes.trim() : existing.notes,
        id,
        req.user.id,
      ]
    );

    const [updatedRows] = await pool.query('SELECT * FROM transactions WHERE id = ?', [id]);
    res.json({ transaction: updatedRows[0] });
  } catch (err) {
    console.error('MySQL update transaction error:', err);
    res.status(500).json({ error: 'Failed to update transaction in MySQL.' });
  }
});

// Delete transaction
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = getPool();
    const [result] = await pool.query('DELETE FROM transactions WHERE id = ? AND userId = ?', [id, req.user.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Transaction not found.' });
    }

    res.json({ message: 'Transaction deleted successfully' });
  } catch (err) {
    console.error('MySQL delete transaction error:', err);
    res.status(500).json({ error: 'Failed to delete transaction from MySQL.' });
  }
});

export default router;
