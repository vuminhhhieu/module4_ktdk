require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const teacherRoutes = require('./routes/teacher.route');
const teacherPositionRoutes = require('./routes/teacherPosition.route');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/teacher_management';

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/teachers', teacherRoutes);
app.use('/teacher-positions', teacherPositionRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Teacher Management API is running!' });
});

// Connect DB & start server
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => console.error('MongoDB connection error:', err));
