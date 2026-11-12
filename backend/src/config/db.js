import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

if (process.env.NODE_ENV === 'production') {
  const requiredDbSettings = ['DB_HOST', 'DB_PORT', 'DB_USER', 'DB_PASSWORD', 'DB_NAME', 'DB_SSL_CA'];
  const missingDbSettings = requiredDbSettings.filter((key) => !process.env[key]);
  if (missingDbSettings.length) {
    throw new Error(`Missing required database configuration: ${missingDbSettings.join(', ')}`);
  }
}

const pool = new Pool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'beatex_db',
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
  ssl: process.env.DB_SSL_CA ? { ca: process.env.DB_SSL_CA, rejectUnauthorized: true } : undefined
});

// Helper to test database connection
export const testConnection = async () => {
  try {
    await pool.query('SELECT 1');
    console.log(`[DB] Successfully connected to PostgreSQL database: ${process.env.DB_NAME || 'beatex_db'}`);
    return true;
  } catch (error) {
    console.error('[DB] Database connection error:', error.message);
    return false;
  }
};

export default pool;
