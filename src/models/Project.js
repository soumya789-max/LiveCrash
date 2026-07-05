import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const ProjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  sdkKey: {
    type: String,
    unique: true,
    default: uuidv4,
  },
  platform: {
    type: String,
    required: true,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Project', ProjectSchema);
