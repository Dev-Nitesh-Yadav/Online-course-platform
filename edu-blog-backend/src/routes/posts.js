const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const { protect, allowRoles } = require('../middleware/auth');

// Create Post (Admin/Editor)
router.post('/', protect, allowRoles('admin', 'editor'), async (req, res) => {
  try {
    const { title, body, tags = [], categories = [] } = req.body;
    const post = await Post.create({ title, body, tags, categories, author: req.user._id });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all posts
router.get('/', async (req, res) => {
  try {
    const { tag, category, q } = req.query;
    const filter = {};
    if (tag) filter.tags = tag;
    if (category) filter.categories = category;
    if (q) filter.title = { $regex: q, $options: 'i' };

    const posts = await Post.find(filter)
      .populate('author', 'username role')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get one post
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'username role');
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update Post (Admin/Editor)
router.put('/:id', protect, allowRoles('admin', 'editor'), async (req, res) => {
  try {
    const { title, body, tags, categories } = req.body;
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $set: { title, body, tags, categories } },
      { new: true, runValidators: true }
    );
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete Post (Admin only)
router.delete('/:id', protect, allowRoles('admin'), async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
