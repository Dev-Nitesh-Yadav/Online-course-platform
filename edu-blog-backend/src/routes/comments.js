const express = require('express');
const router = express.Router({ mergeParams: true });
const Comment = require('../models/Comment');
const { protect } = require('../middleware/auth');

// Add comment to a post
router.post('/:postId', protect, async (req, res) => {
  try {
    const { comment } = req.body;
    if (!comment) return res.status(400).json({ message: 'comment text required' });
    const newComment = await Comment.create({
      comment,
      post: req.params.postId,
      user: req.user._id
    });
    res.status(201).json(newComment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get comments of a post
router.get('/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('user', 'username')
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
