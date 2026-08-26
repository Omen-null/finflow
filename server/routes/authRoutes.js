import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getPool } from '../database.js';
import { authenticate } from '../middleware/auth.js';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'finflow_enterprise_jwt_secret_2026';

// 1. Register Account
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Please provide full name, email, and password.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const pool = getPool();

    // Check if user already exists
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [cleanEmail]);
    if (existing.length > 0) {
      return res.status(400).json({ error: 'An account with this email address already exists.' });
    }

    // Salt and hash password with bcrypt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const userId = `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    // Insert user into MySQL database
    await pool.query(
      'INSERT INTO users (id, name, email, password, avatar, createdAt) VALUES (?, ?, ?, ?, ?, NOW())',
      [userId, name.trim(), cleanEmail, hashedPassword, '']
    );

    const user = { id: userId, name: name.trim(), email: cleanEmail, avatar: '' };
    const token = jwt.sign({ id: userId, email: cleanEmail }, JWT_SECRET, { expiresIn: '30d' });

    res.status(201).json({ user, token, message: 'Account registered successfully.' });
  } catch (error) {
    console.error('[Register Error]', error);
    res.status(500).json({ error: 'Database registration failed: ' + error.message });
  }
});

// 2. Sign In
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Please enter both email and password.' });
    }

    const cleanEmail = email.trim().toLowerCase();
    const pool = getPool();

    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [cleanEmail]);
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email address or password.' });
    }

    const userRow = rows[0];
    const isMatch = await bcrypt.compare(password, userRow.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email address or password.' });
    }

    const user = {
      id: userRow.id,
      name: userRow.name,
      email: userRow.email,
      avatar: userRow.avatar || '',
      createdAt: userRow.createdAt,
    };

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '30d' });

    res.json({ user, token, message: 'Signed in successfully.' });
  } catch (error) {
    console.error('[Login Error]', error);
    res.status(500).json({ error: 'Database login failed: ' + error.message });
  }
});

// 3. Get Current User Profile (Protected)
router.get('/me', authenticate, async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT id, name, email, avatar, createdAt FROM users WHERE id = ?', [req.user.id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'User profile not found.' });
    }

    res.json({ user: rows[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Update Profile (Name, Avatar, Password) (Protected)
router.put('/profile', authenticate, async (req, res) => {
  try {
    const { name, avatar, currentPassword, newPassword } = req.body;
    const pool = getPool();

    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [req.user.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'User not found.' });
    }

    const userRow = rows[0];

    // Password change verification
    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({ error: 'Current password is required to set a new password.' });
      }
      const isMatch = await bcrypt.compare(currentPassword, userRow.password);
      if (!isMatch) {
        return res.status(400).json({ error: 'Current password does not match.' });
      }
      if (newPassword.length < 6) {
        return res.status(400).json({ error: 'New password must be at least 6 characters.' });
      }
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);
      await pool.query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, req.user.id]);
    }

    const updatedName = name !== undefined ? name.trim() : userRow.name;
    const updatedAvatar = avatar !== undefined ? avatar : userRow.avatar;

    await pool.query('UPDATE users SET name = ?, avatar = ? WHERE id = ?', [updatedName, updatedAvatar, req.user.id]);

    const updatedUser = {
      id: userRow.id,
      name: updatedName,
      email: userRow.email,
      avatar: updatedAvatar,
      createdAt: userRow.createdAt,
    };

    res.json({ user: updatedUser, message: 'Profile updated successfully.' });
  } catch (error) {
    console.error('[Profile Update Error]', error);
    res.status(500).json({ error: 'Failed to update profile: ' + error.message });
  }
});

export default router;
