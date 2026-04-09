const express = require('express');
const router = express.Router();
const { 
  getAllGroups, 
  joinGroup, 
  leaveGroup, 
  getMyGroups 
} = require('../controllers/supportGroupController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.get('/', authMiddleware, getAllGroups);
router.post('/:id/join', authMiddleware, joinGroup);
router.post('/:id/leave', authMiddleware, leaveGroup);
router.get('/my-groups', authMiddleware, getMyGroups);

module.exports = router;
