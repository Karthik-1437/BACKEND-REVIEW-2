const { Session, User } = require('../models');

exports.bookSession = async (req, res) => {
  try {
    const { therapistId, therapistName, sessionDate, sessionTime, sessionType, topic, notes } = req.body;
    
    const newSession = await Session.create({
      therapistId,
      therapistName,
      userId: req.user.id,
      sessionDate,
      sessionTime,
      sessionType,
      topic,
      notes,
      status: 'pending' // according to API_INTEGRATION.md
    });

    res.status(201).json({ success: true, data: newSession });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const sessions = await Session.findAll({
      where: { userId: req.user.id },
      order: [['sessionDate', 'ASC']]
    });
    
    res.json({ success: true, data: sessions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    const { status } = req.query;
    let whereClause = {};
    if (status) {
      whereClause.status = status;
    }

    const sessions = await Session.findAll({
      where: whereClause,
      include: [{ model: User, as: 'student', attributes: ['id', 'name', 'email'] }]
    });

    res.json({ success: true, data: sessions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const session = await Session.findByPk(req.params.id);
    if (!session) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    const { status } = req.body; // 'confirmed', 'rejected', etc
    await session.update({ status });

    res.json({ success: true, data: session });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const session = await Session.findByPk(req.params.id);
    if (!session) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Ensure student owns it or user is admin
    if (session.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await session.destroy();
    res.json({ success: true, message: 'Booking cancelled successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
