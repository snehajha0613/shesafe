
// // index.js
// require('dotenv').config();

// const express = require('express');
// const path = require('path');
// const mongoose = require('mongoose');
// require('dotenv').config(); // Load environment variables from .env file

// // Initialize Express app
// const app = express();

// // Middleware for parsing JSON requests
// app.use(express.json());

// // Serve static files from the 'Public' folder
// app.use(express.static(path.join(__dirname, 'Public')));

// // MongoDB connection using the URI from .env
// const uri = process.env.DB_URI;
// mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => {
//     console.log('MongoDB connected successfully');

//     // Start the server after DB connection
//     const PORT = process.env.PORT || 3000;
//     app.listen(PORT, () => {
//       console.log(`Server is running on http://localhost:${PORT}`);
//     });
//   })
//   .catch(err => {
//     console.error('MongoDB connection error:', err);
//   });

//   app.use('/sos', require('./routes/sos'));   //sos 







require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');

const app = express();

// Middleware for parsing JSON requests
app.use(express.json());

// Serve static files from the 'Public' folder
app.use(express.static(path.join(__dirname, 'Public')));

// MongoDB connection using the URI from .env
const uri = process.env.DB_URI;
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('MongoDB connected successfully');

    // Start the server after DB connection
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

// Import and use the SOS route
app.use('/sos', require('./routes/sos'));



