import Redis from 'ioredis';
import dotenv from 'dotenv';

dotenv.config();

const redisUrl =  process.env.REDIS_URL ;

/**
 * Creates a new Redis client with BullMQ-compatible options
 */
export function createRedisClient(options = {}) {
  const client = new Redis(redisUrl, {
    maxRetriesPerRequest: null, // Required for BullMQ compatibility
    ...options,
  });

  client.on('error', (err) => {
    console.error('Redis connection error encountered:', err.message);
    process.exit(1);
  });

  return client;
}

// Singleton connection for the main process API calls
let redis;
try {
  redis = createRedisClient();
  // Verify connection
  redis.on('connect', () => {
    console.log('Redis client connected successfully');
  });
} catch (error) {
  console.error('Failed to initialize primary Redis client:', error.message);
  process.exit(1);
}

export { redis };
