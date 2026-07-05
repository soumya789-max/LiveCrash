import Project from '../models/Project.js';
import { redis } from '../config/redis.js';

/**
 * Create a new monitoring project
 */
export async function createProject(req, res) {
  try {
    const { name, platform } = req.body;
    if (!name || !platform) {
      return res.status(400).json({ error: 'Project name and platform are required' });
    }

    const project = await Project.create({
      name,
      platform,
      ownerId: req.user._id,
    });

    // Warm up the Redis cache immediately to save a DB call on initial error ingestion
    const projectIdStr = project._id.toString();
    await redis.set(`sdkKey:${project.sdkKey}`, projectIdStr, 'EX', 86400); // 24 hours
    await redis.set(`project:${projectIdStr}:sdkKey`, project.sdkKey, 'EX', 86400);

    return res.status(201).json(project);
  } catch (error) {
    console.error('[Project Controller] Create failed:', error.message);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

/**
 * Fetch all projects belonging to the logged-in user
 */
export async function getProjects(req, res) {
  try {
    const projects = await Project.find({ ownerId: req.user._id }).sort({ createdAt: -1 }).lean();
    return res.status(200).json(projects);
  } catch (error) {
    console.error('[Project Controller] Fetch projects failed:', error.message);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

/**
 * Fetch chronological, aggregated list of active issues for a project
 */
export async function getProjectIssues(req, res) {
  try {
    const { id } = req.params;

    // Verify the project exists in MongoDB
    const project = await Project.findById(id).lean();
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Query Redis ZSET to find error fingerprints ordered by lastSeen recency (newest first)
    const fingerprints = await redis.zrevrange(`project:${id}:issues`, 0, -1);

    if (!fingerprints || fingerprints.length === 0) {
      return res.status(200).json([]);
    }

    // High-performance Redis execution: Pipeline all HGETALL queries to prevent round-trip overhead
    const pipeline = redis.pipeline();
    fingerprints.forEach((fingerprint) => {
      pipeline.hgetall(`issue:${fingerprint}`);
    });

    const pipelineResults = await pipeline.exec();

    // Map pipeline results to structured JSON responses
    const issues = fingerprints.map((fingerprint, index) => {
      const [err, hashData] = pipelineResults[index];
      
      if (err) {
        console.error(`[Project Controller] Pipeline hash retrieve failure for ${fingerprint}:`, err);
        return { fingerprint, error: 'Retrieve error' };
      }

      return {
        fingerprint,
        message: hashData.message || 'Unknown error',
        severity: hashData.severity || 'error',
        count: parseInt(hashData.count || '0', 10),
        firstSeen: parseInt(hashData.firstSeen || '0', 10),
        lastSeen: parseInt(hashData.lastSeen || '0', 10),
        sampleStack: hashData.sampleStack || '',
        status: hashData.status || 'active',
      };
    });

    return res.status(200).json(issues);
  } catch (error) {
    console.error('[Project Controller] Fetch issues failed:', error.message);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

/**
 * Fetch a single project by ID
 */
export async function getProjectById(req, res) {
  try {
    const { id } = req.params;
    const project = await Project.findById(id).lean();
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    return res.status(200).json(project);
  } catch (error) {
    console.error('[Project Controller] Fetch project by ID failed:', error.message);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

/**
 * Regenerate the project SDK key (Danger Zone)
 */
import { v4 as uuidv4 } from 'uuid';
export async function regenerateProjectKey(req, res) {
  try {
    const { id } = req.params;
    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const oldSdkKey = project.sdkKey;
    const newSdkKey = uuidv4();
    project.sdkKey = newSdkKey;
    await project.save();

    // Clear old Redis cache keys and warm up the new keys
    await redis.del(`sdkKey:${oldSdkKey}`);
    await redis.set(`sdkKey:${newSdkKey}`, id, 'EX', 86400);
    await redis.set(`project:${id}:sdkKey`, newSdkKey, 'EX', 86400);

    return res.status(200).json(project);
  } catch (error) {
    console.error('[Project Controller] Key regeneration failed:', error.message);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

