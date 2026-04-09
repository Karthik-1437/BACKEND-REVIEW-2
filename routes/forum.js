const express = require('express');
const router = express.Router();
const { 
  getAllPosts, 
  getSinglePost, 
  createPost, 
  createReply, 
  deletePost 
} = require('../controllers/forumController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.get('/posts', authMiddleware, getAllPosts);
router.get('/posts/:id', authMiddleware, getSinglePost);
router.post('/posts', authMiddleware, createPost);
router.post('/posts/:id/replies', authMiddleware, createReply);
router.delete('/posts/:id', authMiddleware, deletePost);

module.exports = router;
