import Project from '../models/Project.js';
import { redis } from '../config/redis.js';
import { errorQueue } from '../queue/errorQueue.js';

/**
 * Fast verification of SDK key using read-through cache
 */
async function getProjectIdBySdkKey(sdkKey) {
  const cacheKey = `sdkKey:${sdkKey}`;
  
  // Try retrieving projectId from Redis cache
  let projectId = await redis.get(cacheKey);
  if (projectId) {
    return projectId;
  }

  // Cache miss: query database
  const project = await Project.findOne({ sdkKey }).lean();
  if (!project) {
    return null;
  }

  projectId = project._id.toString();

  // Populate cache:
  // 1. Mapping sdkKey -> projectId (for ingestion speed)
  // 2. Mapping project:{projectId}:sdkKey -> sdkKey (as specified)
  await redis.set(cacheKey, projectId, 'EX', 86400); // 24 hour cache
  await redis.set(`project:${projectId}:sdkKey`, sdkKey, 'EX', 86400);

  return projectId;
}

/**
 * Handle unauthenticated error ingestion from clients
 */
export async function ingestError(req, res) {
  try {
    const { sdkKey } = req.params;
    if (!sdkKey) {
      return res.status(400).json({ error: 'SDK Key is required' });
    }

    // Fast cache-backed SDK validation
    const projectId = await getProjectIdBySdkKey(sdkKey);
    if (!projectId) {
      return res.status(401).json({ error: 'Invalid SDK Key' });
    }

    // Extract payload details
    const { message, stack, severity, metadata } = req.body;

    // Push into queue asynchronously. We inject the projectId into the job payload.
    await errorQueue.add('process-error', {
      projectId,
      message: message || 'No message provided',
      stack: stack || '',
      severity: severity || 'error',
      metadata: metadata || {},
      timestamp: Date.now(),
    });

    // Return 202 Accepted immediately without waiting for processing
    return res.status(202).json({ status: 'Accepted', message: 'Error queued for processing' });
  } catch (error) {
    console.error('Ingestion endpoint error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
