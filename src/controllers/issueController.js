import { redis } from '../config/redis.js';
import { parseAllStackFrames } from '../utils/fingerprint.js';

/**
 * Fetch complete issue details, parsing stack frames, metadata, and breadcrumbs.
 */
export async function getIssueByFingerprint(req, res) {
  try {
    const { fingerprint } = req.params;
    const issueKey = `issue:${fingerprint}`;

    const exists = await redis.exists(issueKey);
    if (!exists) {
      return res.status(404).json({ error: 'Issue not found' });
    }

    const hashData = await redis.hgetall(issueKey);

    // Parse serialized structures
    const metadata = JSON.parse(hashData.metadata || '{}');
    const breadcrumbs = JSON.parse(hashData.breadcrumbs || '[]');
    const stackFrames = parseAllStackFrames(hashData.sampleStack);

    return res.status(200).json({
      fingerprint,
      title: hashData.message || 'Unknown error',
      message: hashData.message || 'Unknown error',
      severity: hashData.severity || 'error',
      count: parseInt(hashData.count || '0', 10),
      firstSeen: parseInt(hashData.firstSeen || '0', 10),
      lastSeen: parseInt(hashData.lastSeen || '0', 10),
      sampleStack: hashData.sampleStack || '',
      status: hashData.status || 'active',
      metadata,
      breadcrumbs,
      stackFrames
    });
  } catch (error) {
    console.error('[Issue Controller] Fetch issue details failed:', error.message);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

/**
 * Update the status of an issue (active, resolved, ignored) and broadcast the event.
 */
export async function updateIssueStatus(req, res) {
  try {
    const { fingerprint, status } = req.params;
    if (!['active', 'resolved', 'ignored'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status type. Must be active, resolved, or ignored' });
    }

    const issueKey = `issue:${fingerprint}`;
    const exists = await redis.exists(issueKey);
    if (!exists) {
      return res.status(404).json({ error: 'Issue not found' });
    }

    // Set new status in Redis
    await redis.hset(issueKey, 'status', status);

    const hashData = await redis.hgetall(issueKey);
    const projectId = hashData.projectId;

    if (projectId) {
      // Publish event via Redis Pub/Sub for live room updates
      const eventPayload = {
        type: 'status-update',
        status,
        fingerprint,
        projectId
      };
      await redis.publish(`channel:project:${projectId}`, JSON.stringify(eventPayload));
    }

    return res.status(200).json({
      status: 'Success',
      message: `Issue status successfully updated to ${status}`
    });
  } catch (error) {
    console.error('[Issue Controller] Status update failed:', error.message);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
