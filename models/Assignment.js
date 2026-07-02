const mongoose = require('mongoose');

const AssignmentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  deadline: {
    type: String, // የማስረከቢያ ቀን
    required: true
  },
  postedBy: {
    type: String, // የለጠፈው መምህር ስም ወይም መለያ
    default: 'Teacher'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Assignment', AssignmentSchema);