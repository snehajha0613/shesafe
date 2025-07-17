// const express = require('express');
// const connectDB = require('./config/db');
// const authRoutes = require('./routes/auth');

// const app = express();

// // Connect to database
// connectDB();

// // Middleware
// app.use(express.json());

// // Routes
// app.use('/api/auth', authRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const sosRoute = require('./routes/sos');  // Sos route import

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);  // Existing route for authentication
app.use('/sos', sosRoute);  // New route for SOS functionality

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

