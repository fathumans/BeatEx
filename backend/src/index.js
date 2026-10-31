import app from './app.js';
import { testConnection } from './config/db.js';
import pool from './config/db.js';

let PORT = Number(process.env.PORT) || 5001;

async function startServer(targetPort = PORT) {
  console.log('='.repeat(50));
  console.log('🚀 Starting BeatEx Backend Server...');
  console.log('='.repeat(50));

  // Test MySQL connection
  const isDbReady = await testConnection();
  if (!isDbReady) {
    console.warn('⚠️  Warning: MySQL database is not reachable yet.');
    console.warn('    Ensure MySQL server is running and run "npm run db:init".');
  }

  const server = app.listen(targetPort);

  server.on('listening', () => {
    const address = server.address();
    const actualPort = typeof address === 'string' ? address : address.port;
    console.log(`✅ BeatEx API Server is running on: http://localhost:${actualPort}`);
    console.log(`📡 Healthcheck endpoint: http://localhost:${actualPort}/api/health`);
    console.log(`🔐 Auth endpoints: http://localhost:${actualPort}/api/auth/register, /login, /me`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`⚠️  Порт ${targetPort} уже занят (на macOS порт 5000 часто занят системным AirPlay / ControlCenter).`);
      const nextPort = targetPort + 1;
      console.log(`🔄 Пробуем запустить сервер на следующем свободном порту: ${nextPort}...`);
      server.close();
      startServer(nextPort);
    } else {
      console.error('❌ Ошибка запуска сервера:', err);
      process.exit(1);
    }
  });

  // Graceful shutdown
  const shutdown = async () => {
    console.log('\n[Server] Shutting down gracefully...');
    server.close(async () => {
      console.log('[Server] HTTP server closed.');
      await pool.end();
      console.log('[Server] Database pool closed.');
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer();
