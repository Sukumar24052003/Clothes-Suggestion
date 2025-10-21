// server/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path');

// Route Imports
const authRoutes = require('./routes/auth');
const inventoryRoutes = require('./routes/inventory');
const suggestionRoutes = require('./routes/suggestions');

// Database Connection
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Body parser

// Serve uploaded images statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/suggestions', suggestionRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));