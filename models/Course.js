const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  teacher: {
    type: String, // የትኛው መምህር እንደጫነው ለማወቅ (የመምህሩ ስም ወይም ID)
    required: true
  },
  lessons: [
    {
      title: { type: String, required: true },
      videoUrl: { type: String }, // ለቪዲዮ ሊንክ (ካለ)
      content: { type: String }   // ለተጨማሪ ፅሁፍ ወይም ማብራሪያ
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Course', CourseSchema);