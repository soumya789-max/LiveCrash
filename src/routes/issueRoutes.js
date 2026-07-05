import express from 'express';
import { getIssueByFingerprint, updateIssueStatus } from '../controllers/issueController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply JWT authentication protection to all issue endpoints
router.use(protect);

router.get('/:fingerprint', getIssueByFingerprint);
router.post('/:fingerprint/:status', updateIssueStatus);

export default router;
