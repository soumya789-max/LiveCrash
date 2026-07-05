import express from 'express';
import { ingestError } from '../controllers/ingestController.js';

const router = express.Router();

// Public ingestion route
router.post('/:sdkKey', ingestError);

export default router;
