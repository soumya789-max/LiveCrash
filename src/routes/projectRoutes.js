import express from 'express';
import { createProject, getProjects, getProjectIssues, getProjectById, regenerateProjectKey } from '../controllers/projectController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply JWT authentication protection to all project endpoints
router.use(protect);

router.route('/')
  .post(createProject)
  .get(getProjects);

router.get('/:id', getProjectById);
router.get('/:id/issues', getProjectIssues);
router.post('/:id/regenerate-key', regenerateProjectKey);

export default router;
