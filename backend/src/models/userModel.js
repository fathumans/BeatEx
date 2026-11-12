import pool from '../config/db.js';

export const UserModel = {
  /**
   * Create a new user in PostgreSQL
   */
  async create({ username, email, passwordHash, displayName = null, role = 'user' }) {
    const query = `
      INSERT INTO users (username, email, password_hash, display_name, role)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id
    `;
    const result = await pool.query(query, [
      username.toLowerCase().trim(),
      email.toLowerCase().trim(),
      passwordHash,
      displayName || username,
      role
    ]);
    return result.rows[0].id;
  },

  /**
   * Find user by email or username (for login)
   */
  async findByEmailOrUsername(identifier) {
    const cleanIdentifier = identifier.toLowerCase().trim();
    const query = `
      SELECT id, username, email, password_hash, display_name, bio, avatar_url, banner_url, role, balance, created_at
      FROM users
      WHERE username = $1 OR email = $2
      LIMIT 1
    `;
    const result = await pool.query(query, [cleanIdentifier, cleanIdentifier]);
    return result.rows[0] || null;
  },

  /**
   * Find user by ID (excluding sensitive fields)
   */
  async findById(id) {
    const query = `
      SELECT id, username, email, display_name, bio, avatar_url, banner_url, role, balance, created_at, updated_at
      FROM users
      WHERE id = $1
      LIMIT 1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  },

  /**
   * Check if username exists
   */
  async findByUsername(username) {
    const query = `SELECT id, username FROM users WHERE username = $1 LIMIT 1`;
    const result = await pool.query(query, [username.toLowerCase().trim()]);
    return result.rows[0] || null;
  },

  /**
   * Check if email exists
   */
  async findByEmail(email) {
    const query = `SELECT id, email FROM users WHERE email = $1 LIMIT 1`;
    const result = await pool.query(query, [email.toLowerCase().trim()]);
    return result.rows[0] || null;
  },

  /**
   * Update user profile information
   */
  async updateProfile(id, { displayName, bio, avatarUrl, bannerUrl }) {
    const updates = [];
    const values = [];

    if (displayName !== undefined) {
      updates.push(`display_name = $${values.length + 1}`);
      values.push(displayName);
    }
    if (bio !== undefined) {
      updates.push(`bio = $${values.length + 1}`);
      values.push(bio);
    }
    if (avatarUrl !== undefined) {
      updates.push(`avatar_url = $${values.length + 1}`);
      values.push(avatarUrl);
    }
    if (bannerUrl !== undefined) {
      updates.push(`banner_url = $${values.length + 1}`);
      values.push(bannerUrl);
    }

    if (updates.length === 0) return true;

    values.push(id);
    const query = `UPDATE users SET ${updates.join(', ')} WHERE id = $${values.length}`;
    const result = await pool.query(query, values);
    return result.rowCount > 0;
  },

  /**
   * Set password reset token
   */
  async setResetToken(email, token, expiresAt) {
    const query = `
      UPDATE users 
      SET reset_token = $1, reset_token_expires = $2
      WHERE email = $3
    `;
    const result = await pool.query(query, [token, expiresAt, email.toLowerCase().trim()]);
    return result.rowCount > 0;
  },

  /**
   * Find user by valid reset token
   */
  async findByResetToken(token) {
    const query = `
      SELECT id, email, username
      FROM users
      WHERE reset_token = $1 AND reset_token_expires > CURRENT_TIMESTAMP
      LIMIT 1
    `;
    const result = await pool.query(query, [token]);
    return result.rows[0] || null;
  },

  /**
   * Update password and clear reset token
   */
  async updatePassword(id, passwordHash) {
    const query = `
      UPDATE users 
      SET password_hash = $1, reset_token = NULL, reset_token_expires = NULL
      WHERE id = $2
    `;
    const result = await pool.query(query, [passwordHash, id]);
    return result.rowCount > 0;
  },

  /**
   * Update user balance (deposit, earn, spend)
   */
  async updateBalance(id, amountDelta) {
    const query = `
      UPDATE users 
      SET balance = balance + $1
      WHERE id = $2 AND (balance + $3) >= 0
    `;
    const result = await pool.query(query, [amountDelta, id, amountDelta]);
    return result.rowCount > 0;
  },

  /**
   * Get list of artists for homepage / community
   */
  async getArtists(limit = 10) {
    const query = `
      SELECT id, username, display_name, avatar_url, bio, role, created_at
      FROM users
      WHERE role = 'artist' OR role = 'admin'
      ORDER BY created_at DESC
      LIMIT $1
    `;
    const result = await pool.query(query, [Number(limit)]);
    return result.rows;
  }
};
