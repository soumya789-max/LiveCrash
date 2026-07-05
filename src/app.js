import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import ingestRoutes from './routes/ingestRoutes.js';
import issueRoutes from './routes/issueRoutes.js';

dotenv.config();

const app = express();

// Standard Express Middlewares
app.use(cors({
origin:'*'
}));
app.use(express.json());

// Route Registrations
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/ingest', ingestRoutes);
app.use('/api/issues', issueRoutes);

// General health probe endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Capture non-existent endpoint requests
app.use((req, res) => {
  res.status(404).json({ error: 'Resource path not found' });
});

export default app;
