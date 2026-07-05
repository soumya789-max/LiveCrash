import http from 'http';
import app from './app.js';
import { connectDB } from './config/db.js';
import { initSocketService } from './services/socketService.js';

const PORT = process.env.PORT || 5001;

async function startServer() {
  console.log('Starting LiveCrash main server process...');

  // 1. Establish MongoDB connection (fails and crashes process if connection fails)
  await connectDB();

  // 2. Wrap Express App in an HTTP Server
  const server = http.createServer(app);

  // 3. Initialize Socket.io and start the Redis Pub/Sub real-time bridge
  initSocketService(server);

  // 4. Start listening for incoming connections
  server.listen(PORT, () => {
    console.log(`LiveCrash Server successfully listening on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Fatal crash during LiveCrash server startup:', error.message);
  process.exit(1);
});
