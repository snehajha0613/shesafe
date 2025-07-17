



require('dotenv').config();
const twilio = require('twilio');

// Initialize Twilio client
const client = new twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// Function to send SOS alert
const sendSOSAlert = async (req, res) => {
    try {
        const { phoneNumbers } = req.body;
        const message = "I need help! Please contact me immediately.";

        console.log("Received phone numbers:", phoneNumbers); // Check if phone numbers are received
        console.log("Message to be sent:", message);
        console.log("Twilio SID:", process.env.TWILIO_ACCOUNT_SID); // Debug Twilio SID
        console.log("Twilio Auth Token:", process.env.TWILIO_AUTH_TOKEN); // Debug Twilio Auth Token
        console.log("Twilio Phone Number:", process.env.TWILIO_PHONE_NUMBER); // Debug Twilio phone number

        // Send SMS to each number
        for (const number of phoneNumbers) {
            console.log(`Sending message to ${number}`);
            await client.messages.create({
                body: message,
                from: process.env.TWILIO_PHONE_NUMBER,
                to: number
            });
        }

        res.status(200).json({ message: "SOS alerts sent successfully." });
    } catch (error) {
        console.error("Error sending SOS alert:", error); // Prints the exact error message
        res.status(500).json({ error: "Failed to send SOS alert." });
    }
};

module.exports = { sendSOSAlert };
