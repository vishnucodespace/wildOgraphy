// routes/postRoutes.js
import express from 'express';
import Post from '../models/Post.jsx';

const router = express.Router();

// Create a new post
router.post('/', async (req, res) => {
  try {
    const { userId, img, title } = req.body;
    const post = await Post.create({ userId, img, title });
    res.json(post);
  } catch (error) {
    console.error('Error in /api/posts (POST):', error);
    res.status(500).json({ error: error.message });
  }
});

// Get posts (all or filtered by userId)
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    const filter = userId ? { userId } : {};
    const posts = await Post.find(filter).populate('userId', 'name email avatar');
    res.json(posts);
  } catch (error) {
    console.error('Error in /api/posts (GET):', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
