const express = require('express');
const router = express.Router();
const { 
  getAllResources, 
  getSingleResource, 
  createResource, 
  updateResource, 
  deleteResource 
} = require('../controllers/resourceController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// Public or student routes
router.get('/', getAllResources);
router.get('/:id', getSingleResource);

// Admin routes
router.post('/', authMiddleware, adminMiddleware, createResource);
router.put('/:id', authMiddleware, adminMiddleware, updateResource);
router.delete('/:id', authMiddleware, adminMiddleware, deleteResource);

module.exports = router;
