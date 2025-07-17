

// // Required libraries ko import karein
// const express = require('express');
// const path = require('path');
// const mongoose = require('mongoose');

// // Express app banayein
// const app = express();
// const PORT = 3000; // Port define karein

// // Static files serve karne ke liye public folder ko set karein
// app.use(express.static(path.join(__dirname, 'Public'))); // 'Public' folder ka path

// // JSON parsing middleware ko use karein
// app.use(express.json());

// // MongoDB connection string

// //const dbPassword = 'Heyyprog%7'; // Actual password yahan replace karein
// //const uri = `mongodb+srv://pratibhaa2005:${dbPassword}@cluster0.nct1s.mongodb.net/test?retryWrites=true&w=majority&appName=Cluster0`;


// const dbPassword = 'Heyyprog%407'; // URL-encoded password
// const uri = `mongodb+srv://pratibhaa2005:${dbPassword}@cluster0.nct1s.mongodb.net/test?retryWrites=true&w=majority`;

// // MongoDB se connect karein
// mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => {
//     console.log('MongoDB connected successfully');

//     // Server ko start karein
//     app.listen(PORT, () => {
//       console.log(`Server is running on http://localhost:${PORT}`);
//     });
//   })
//   .catch(err => {
//     console.error('MongoDB connection error:', err);
//   });

// // Routes ko import karein
// const locationRoutes = require('./routes/location');

// // Routes set karein
// app.use('/api/location', locationRoutes);




// Required libraries ko import karein
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config(); // dotenv ko configure karein

// Express app banayein
const app = express();
const PORT = 3000; // Port define karein

// Static files serve karne ke liye 'Public' folder ko set karein
app.use(express.static(path.join(__dirname, 'Public'))); // 'Public' folder ka path

// JSON parsing middleware ko use karein
app.use(express.json());

// MongoDB connection string from .env file
const uri = process.env.DB_URI; // URI ko env file se le rahe hain

// MongoDB se connect karein
mongoose.connect(uri)
  .then(() => {
    console.log('MongoDB connected successfully');

    // Server ko start karein
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

// Routes ko import karein
const locationRoutes = require('./routes/location');

// Routes set karein
app.use('/api/location', locationRoutes);
