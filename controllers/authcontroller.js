// const twilio = require('twilio');

// // Use environment variables for sensitive data
// const client = new twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// exports.sendAlert = (req, res) => {
//   client.messages
//     .create({
//       body: 'This is a test alert message from Twilio!',
//       from: process.env.TWILIO_PHONE_NUMBER, // Your Twilio number
//       to: '+916370391562' // The user's phone number
//     })
//     .then((message) => res.status(200).send(`Message sent: ${message.sid}`))
//     .catch((error) => res.status(500).send(error.message));
// };
