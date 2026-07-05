import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Express middleware to protect API routes with JWT authentication
 */
export async function protect(req, res, next) {
  let token;

  // Check for JWT token in headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // Decode and verify token
      const jwtSecret = process.env.JWT_SECRET || 'supersecretjwtkeyforlivecrash123';
      const decoded = jwt.verify(token, jwtSecret);

      // Fetch user from DB, omitting password hash
      req.user = await User.findById(decoded.id).select('-passwordHash');

      if (!req.user) {
        return res.status(401).json({ error: 'Not authorized, user matching token does not exist' });
      }

      return next();
    } catch (error) {
      console.error('[Auth Middleware] JWT Validation failed:', error.message);
      return res.status(401).json({ error: 'Not authorized, invalid token' });
    }
  }

  if (!token) {
    return res.status(401).json({ error: 'Not authorized, no Bearer token provided' });
  }
}
