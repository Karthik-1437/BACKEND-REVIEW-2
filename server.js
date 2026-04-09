require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db');

// Import routes (we will create these)
const authRoutes = require('./routes/auth');
const resourceRoutes = require('./routes/resources');
const sessionRoutes = require('./routes/sessions');
const groupRoutes = require('./routes/supportGroups');
const forumRoutes = require('./routes/forum');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Main entry point for routes
app.use('/api/auth', authRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/support-groups', groupRoutes);
app.use('/api/forum', forumRoutes);

// Default error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server Error' });
});

app.get('/', (req, res) => {
    res.json({ message: "Welcome to Mental Health Platform API" });
});

// Require models to initialize associations
require('./models');

// Sync database and start server
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}).catch(err => {
  console.error("Failed to sync database: ", err);
});
