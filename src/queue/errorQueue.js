import { Queue } from 'bullmq';
import { redis } from '../config/redis.js';

// Define the queue instance
export const errorQueue = new Queue('errors', {
  connection: redis,
});

console.log('BullMQ Queue "errors" initialized.');
