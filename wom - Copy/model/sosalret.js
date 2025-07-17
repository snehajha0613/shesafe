const mongoose = require('mongoose');

const sosAlertSchema = new mongoose.Schema({
    location: String,
    networkStatus: String,
    message: String,
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('SOSAlert', sosAlertSchema);
