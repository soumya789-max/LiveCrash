import { Server } from 'socket.io';
import { createRedisClient } from '../config/redis.js';

/**
 * Initializes the Socket.io Server and binds the Redis Subscriber real-time bridge.
 * 
 * @param {object} httpServer - Express HTTP Server instance
 * @returns {Server} Socket.io server instance
 */
export function initSocketService(httpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: '*',
      methods: ['GET', 'POST'],
    },
  });

  // 1. Configure Socket.io connection logic
  io.on('connection', (socket) => {
    console.log(`[Socket.io] Client connected: ${socket.id}`);

    // Read projectId from connection handshake query parameters
    const { projectId } = socket.handshake.query;
    if (projectId) {
      socket.join(projectId);
      console.log(`[Socket.io] Socket ${socket.id} joined room ${projectId} via query string`);
    }

    // Support manual client join requests
    socket.on('join', (roomProjectId) => {
      if (roomProjectId) {
        socket.join(roomProjectId);
        console.log(`[Socket.io] Socket ${socket.id} manually joined room ${roomProjectId}`);
      }
    });

    socket.on('disconnect', () => {
      console.log(`[Socket.io] Client disconnected: ${socket.id}`);
    });
  });

  // 2. Spin up independent Redis subscriber client
  const redisSubscriber = createRedisClient();

  redisSubscriber.psubscribe('channel:project:*', (err, count) => {
    if (err) {
      console.error('[Redis Pub/Sub] Error subscribing to channel:project:* - ', err.message);
    } else {
      console.log(`[Redis Pub/Sub] Subscribed successfully. Pattern active channels: ${count}`);
    }
  });

  // 3. Listen to pattern messages and broadcast to matching Socket.io rooms
  redisSubscriber.on('pmessage', (pattern, channel, message) => {
    try {
      // Channel pattern expected: "channel:project:{projectId}"
      const parts = channel.split(':');
      const projectId = parts[2];

      if (!projectId) {
        console.warn(`[Redis Pub/Sub] Unparseable channel name for routing: ${channel}`);
        return;
      }

      const parsedPayload = JSON.parse(message);
      
      // Emit the update to the specific Room matching the projectId
      io.to(projectId).emit('issue:updated', parsedPayload);
      console.log(`[Redis Pub/Sub -> Socket.io] Forwarded update for room: ${projectId}`);
    } catch (error) {
      console.error('[Redis Pub/Sub] Failed to route pub/sub message to socket room:', error.message);
    }
  });

  return io;
}
