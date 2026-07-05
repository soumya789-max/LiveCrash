import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Generates a standard JWT token for an authenticated user
 */
function generateToken(userId) {
  const jwtSecret = process.env.JWT_SECRET || 'supersecretjwtkeyforlivecrash123';
  return jwt.sign({ id: userId }, jwtSecret, {
    expiresIn: '30d',
  });
}

/**
 * Register a new user
 */
export async function registerUser(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    const emailExists = await User.findOne({ email }).lean();
    if (emailExists) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    // Instantiates the User. Pre-save hook handles hashing of passwordHash.
    const user = await User.create({
      name,
      email,
      passwordHash: password,
    });

    return res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('[Auth Controller] Registration failure:', error.message);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

/**
 * Authenticate existing user credentials
 */
export async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    return res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('[Auth Controller] Login failure:', error.message);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
