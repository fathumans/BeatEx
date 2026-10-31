import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const DB_HOST = process.env.DB_HOST || '127.0.0.1';
const DB_PORT = Number(process.env.DB_PORT) || 3306;
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_NAME = process.env.DB_NAME || 'beatex_db';

export async function initializeDatabase() {
  console.log(`[DB Init] Connecting to MySQL server at ${DB_HOST}:${DB_PORT} as ${DB_USER}...`);

  let rootConnection;
  try {
    // 1. Connect without database name to ensure database exists
    rootConnection = await mysql.createConnection({
      host: DB_HOST,
      port: DB_PORT,
      user: DB_USER,
      password: DB_PASSWORD,
      multipleStatements: true
    });

    await rootConnection.query(
      `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
    );
    console.log(`[DB Init] Database "${DB_NAME}" confirmed/created.`);
    await rootConnection.end();

    // 2. Connect directly to target database and run schema.sql
    const dbConnection = await mysql.createConnection({
      host: DB_HOST,
      port: DB_PORT,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
      multipleStatements: true
    });

    const schemaPath = path.resolve(__dirname, 'schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');

    await dbConnection.query(schemaSql);
    console.log('[DB Init] Tables created successfully.');

    // 3. Seed demo user if none exists
    const [existingUsers] = await dbConnection.query('SELECT id FROM users LIMIT 1');
    if (existingUsers.length === 0) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('password123', salt);

      await dbConnection.query(
        `INSERT INTO users (username, email, password_hash, display_name, bio, role, balance)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          'demo_producer',
          'producer@beatex.com',
          hashedPassword,
          'Demo Producer',
          'Sound designer & beatmaker at BeatEx platform.',
          'artist',
          150.00
        ]
      );
      console.log('[DB Init] Created demo user:');
      console.log('          - Username: demo_producer (or email: producer@beatex.com)');
      console.log('          - Password: password123');
    }

    await dbConnection.end();
    console.log('[DB Init] Database initialization completed successfully!');
    return true;
  } catch (error) {
    console.error('[DB Init] Error during database initialization:', error.message);
    if (rootConnection) await rootConnection.end().catch(() => {});
    return false;
  }
}

// Run if called directly
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  initializeDatabase().then((success) => {
    process.exit(success ? 0 : 1);
  });
}
