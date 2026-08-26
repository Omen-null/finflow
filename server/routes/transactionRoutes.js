import express from 'express';
import { getPool } from '../database.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Helper to safely format any date into SQL YYYY-MM-DD format
const sanitizeSqlDate = (val) => {
  if (!val) return new Date().toISOString().slice(0, 10);
  try {
    const str = String(val).trim();
    if (str.includes('T')) {
      return str.split('T')[0];
    }
    const d = new Date(val);
    if (!isNaN(d.getTime())) {
      return d.toISOString().slice(0, 10);
    }
    return str.slice(0, 10);
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
};

// All transaction routes are strictly user-isolated
router.use(authenticate);

// 1. Get all transactions for current authenticated user
router.get('/', async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query(
      'SELECT id, userId, title, category, amount, type, DATE_FORMAT(date, "%Y-%m-%d") as date, status, paymentMethod, notes, createdAt FROM transactions WHERE userId = ? ORDER BY date DESC, createdAt DESC',
      [req.user.id]
    );
    res.json({ transactions: rows });
  } catch (error) {
    console.error('[Transactions GET Error]', error);
    res.status(500).json({ error: 'Failed to fetch transactions: ' + error.message });
  }
});

// 2. Create new transaction for current authenticated user
router.post('/', async (req, res) => {
  try {
    const { title, category, amount, type, date, status, paymentMethod, notes } = req.body;

    if (!title || amount === undefined || !category || !type) {
      return res.status(400).json({ error: 'Missing required transaction fields.' });
    }

    const txId = `tx_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const finalAmount = type === 'expense' ? -Math.abs(Number(amount)) : Math.abs(Number(amount));
    const safeDate = sanitizeSqlDate(date);
    const pool = getPool();

    await pool.query(
      `INSERT INTO transactions (id, userId, title, category, amount, type, date, status, paymentMethod, notes, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        txId,
        req.user.id,
        title.trim(),
        category,
        finalAmount,
        type,
        safeDate,
        status || 'completed',
        paymentMethod || 'Credit Card',
        notes || '',
      ]
    );

    const [createdRows] = await pool.query(
      'SELECT id, userId, title, category, amount, type, DATE_FORMAT(date, "%Y-%m-%d") as date, status, paymentMethod, notes, createdAt FROM transactions WHERE id = ?',
      [txId]
    );
    res.status(201).json({ transaction: createdRows[0], message: 'Transaction created successfully.' });
  } catch (error) {
    console.error('[Transactions POST Error]', error);
    res.status(500).json({ error: 'Failed to save transaction: ' + error.message });
  }
});

// 3. Update existing transaction (User isolation verified)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, amount, type, date, status, paymentMethod, notes } = req.body;
    const pool = getPool();

    // Verify ownership
    const [existing] = await pool.query('SELECT * FROM transactions WHERE id = ? AND userId = ?', [id, req.user.id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Transaction not found or access denied.' });
    }

    const current = existing[0];
    const finalAmount = amount !== undefined
      ? (type || current.type) === 'expense' ? -Math.abs(Number(amount)) : Math.abs(Number(amount))
      : current.amount;
    const safeDate = date !== undefined ? sanitizeSqlDate(date) : sanitizeSqlDate(current.date);

    await pool.query(
      `UPDATE transactions 
       SET title = ?, category = ?, amount = ?, type = ?, date = ?, status = ?, paymentMethod = ?, notes = ?
       WHERE id = ? AND userId = ?`,
      [
        title !== undefined ? title.trim() : current.title,
        category || current.category,
        finalAmount,
        type || current.type,
        safeDate,
        status || current.status,
        paymentMethod || current.paymentMethod,
        notes !== undefined ? notes : current.notes,
        id,
        req.user.id,
      ]
    );

    const [updatedRows] = await pool.query(
      'SELECT id, userId, title, category, amount, type, DATE_FORMAT(date, "%Y-%m-%d") as date, status, paymentMethod, notes, createdAt FROM transactions WHERE id = ?',
      [id]
    );
    res.json({ transaction: updatedRows[0], message: 'Transaction updated successfully.' });
  } catch (error) {
    console.error('[Transactions PUT Error]', error);
    res.status(500).json({ error: 'Failed to update transaction: ' + error.message });
  }
});

// 4. Delete transaction (User isolation verified)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const pool = getPool();

    const [result] = await pool.query('DELETE FROM transactions WHERE id = ? AND userId = ?', [id, req.user.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Transaction not found or access denied.' });
    }

    res.json({ success: true, message: 'Transaction deleted successfully.' });
  } catch (error) {
    console.error('[Transactions DELETE Error]', error);
    res.status(500).json({ error: 'Failed to delete transaction: ' + error.message });
  }
});

export default router;
