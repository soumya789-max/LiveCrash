import { Worker } from 'bullmq';
import { createRedisClient } from '../config/redis.js';
import { generateFingerprint } from '../utils/fingerprint.js';

console.log('LiveCrash worker process starting...');

// Instantiate dedicated connections for the worker, publisher, and Redis command actions.
// This is necessary to avoid blocking connections.
const workerConnection = createRedisClient();
const redisPublisher = createRedisClient();
const redisClient = createRedisClient();

const worker = new Worker(
  'errors',
  async (job) => {
    const { projectId, message, stack, severity, metadata, breadcrumbs } = job.data;
    console.log(`[Worker] Received job ${job.id} for project ${projectId}`);

    try {
      // 1. Calculate the error SHA-256 fingerprint
      const fingerprint = generateFingerprint(message, stack);
      const timestamp = Math.floor(Date.now() / 1000);
      const issueKey = `issue:${fingerprint}`;

      // 2. Perform atomic distributed updates on the Redis Hash
      // We use hsetnx on 'firstSeen' to check-and-initialize atomically.
      const isNew = await redisClient.hsetnx(issueKey, 'firstSeen', timestamp);

      const metadataStr = JSON.stringify(metadata || {});
      const breadcrumbsStr = JSON.stringify(breadcrumbs || []);

      if (isNew === 1) {
        // Initialize new issue fields
        await redisClient.hset(issueKey, {
          projectId: projectId || '',
          message: message || 'Unknown error',
          severity: severity || 'error',
          count: '1',
          lastSeen: timestamp.toString(),
          sampleStack: stack || '',
          metadata: metadataStr,
          breadcrumbs: breadcrumbsStr,
          status: 'active'
        });
      } else {
        // Increment count and update lastSeen for existing issue
        await redisClient.hincrby(issueKey, 'count', 1);
        await redisClient.hset(issueKey, {
          lastSeen: timestamp.toString(),
          metadata: metadataStr,
          breadcrumbs: breadcrumbsStr
        });
      }

      // 3. Update the Project Issues ZSET (ordered chronologically by lastSeen recency)
      await redisClient.zadd(`project:${projectId}:issues`, timestamp, fingerprint);

      // 4. Read back the updated details to publish complete, structured state
      const updatedHash = await redisClient.hgetall(issueKey);

      const updatePayload = {
        projectId,
        fingerprint,
        message: updatedHash.message,
        severity: updatedHash.severity,
        count: parseInt(updatedHash.count || '1', 10),
        firstSeen: parseInt(updatedHash.firstSeen || timestamp.toString(), 10),
        lastSeen: parseInt(updatedHash.lastSeen || timestamp.toString(), 10),
        sampleStack: updatedHash.sampleStack,
        metadata: JSON.parse(updatedHash.metadata || '{}'),
        breadcrumbs: JSON.parse(updatedHash.breadcrumbs || '[]'),
        status: updatedHash.status || 'active'
      };

      // 5. Publish structural update payload to the project-specific Redis Pub/Sub channel
      const channelName = `channel:project:${projectId}`;
      await redisPublisher.publish(channelName, JSON.stringify(updatePayload));
      
      console.log(`[Worker] Fingerprint ${fingerprint} updated & published on ${channelName}`);
    } catch (error) {
      console.error(`[Worker] Failed processing job ${job.id}:`, error);
      throw error;
    }
  },
  {
    connection: workerConnection,
    concurrency: 5, // Concurrent jobs per worker instance
  }
);

worker.on('active', (job) => {
  console.log(`[Worker] Active: Job ${job.id}`);
});

worker.on('completed', (job) => {
  console.log(`[Worker] Completed: Job ${job.id}`);
});

worker.on('failed', (job, err) => {
  console.error(`[Worker] Failed: Job ${job.id || 'unknown'} - Error:`, err.message);
});

process.on('SIGTERM', async () => {
  console.log('[Worker] SIGTERM received. Shutting down worker...');
  await worker.close();
  await workerConnection.quit();
  await redisPublisher.quit();
  await redisClient.quit();
  process.exit(0);
});
