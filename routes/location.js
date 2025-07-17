// routes/location.js
const express = require('express');
const router = express.Router();
const Location = require('../model/location'); // Location model ko import karein

// POST route to save location
router.post('/save-location', async (req, res) => {
    const { latitude, longitude } = req.body; // Request body se latitude aur longitude lein
    console.log(`Received location: Latitude ${latitude}, Longitude ${longitude}`); // Log the received values

    try {
        // Naya Location document banayein
        const newLocation = new Location({ latitude, longitude });
        await newLocation.save(); // Document ko save karein
        res.status(200).json({ message: 'Location saved successfully!' }); // Success response
    } catch (error) {
        console.error('Error saving location:', error); // Error log karein
        res.status(500).json({ message: 'Error saving location', error }); // Error response
    }
});

module.exports = router; // Router ko export karein




