const express = require('express');
const router = express.Router();
const { sendSOSAlert } = require('../controllers/sendAlert'); // Adjust the path if needed

router.post('/sendAlert', sendSOSAlert); // Define the route

module.exports = router; // Export the router, not an object or function directly


