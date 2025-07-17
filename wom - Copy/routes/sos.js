// // routes/sos.js
// const express = require('express');
// const router = express.Router();

// // Endpoint to trigger SOS alert
// router.post('/send', (req, res) => {
//     // Check for network status or area
//     const { location, networkStatus } = req.body;
    
//     if (networkStatus === 'no_network') {
//         // Predefined SOS message
//         const sosMessage = 'Alert! You are entering a no-network area. Please be cautious.';
        
//         // You can also store the SOS alert in the database or send a notification to a contact
//         // Add database logic here if required
        
//         return res.status(200).json({ success: true, message: sosMessage });
//     } else {
//         return res.status(200).json({ success: false, message: 'Network is available' });
//     }
// });

// module.exports = router;






const express = require('express');
const router = express.Router();
const SOSAlert = require('../model/sosAlert'); // Import SOS model

// Endpoint to trigger SOS alert
router.post('/send', async (req, res) => {
    const { location, networkStatus } = req.body;

    if (networkStatus === 'no_network') {
        const sosMessage = 'Alert! You are entering a no-network area. Please be cautious.';

        // Save SOS alert to database
        try {
            const sosAlert = new SOSAlert({ location, networkStatus, message: sosMessage });
            await sosAlert.save(); // Save the alert in the database
            return res.status(200).json({ success: true, message: sosMessage });
        } catch (error) {
            return res.status(500).json({ success: false, message: 'Error saving SOS alert' });
        }
    } else {
        return res.status(200).json({ success: false, message: 'Network is available' });
    }
});

module.exports = router;

