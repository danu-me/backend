const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  sender: { type: String, required: true },  // የላኪው ስም
  role: { type: String, required: true },    // ተማሪ/መምህር/አድሚን
  text: { type: String, required: true },    // የላከው መልእክት
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Message', MessageSchema);