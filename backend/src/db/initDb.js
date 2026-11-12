import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import pool from '../config/db.js';
import { initializeSchema } from './schemaManager.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
export async function initializeDatabase() {
  try {
    await pool.query('SELECT 1');
    await initializeSchema();

    console.log('[DB Init] PostgreSQL tables created successfully.');
    return true;
  } catch (error) {
    console.error('[DB Init] Error during PostgreSQL initialization:', error.message);
    return false;
  } finally {
    await pool.end();
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  initializeDatabase().then((success) => {
    process.exit(success ? 0 : 1);
  });
}
