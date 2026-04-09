const express = require('express');
const router = express.Router();
const { 
  bookSession, 
  getMyBookings, 
  getAllBookings, 
  updateBookingStatus, 
  cancelBooking 
} = require('../controllers/sessionController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// Student routes
router.post('/book', authMiddleware, bookSession);
router.get('/my-bookings', authMiddleware, getMyBookings);
router.delete('/:id', authMiddleware, cancelBooking);

// Admin routes
router.get('/all', authMiddleware, adminMiddleware, getAllBookings);
router.put('/:id/status', authMiddleware, adminMiddleware, updateBookingStatus);

module.exports = router;
