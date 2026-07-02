const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// 1. ➕ አዲስ ኮርስ መጫኛ ኤፒአይ (ለመምህራን)
router.post('/add', async (req, res) => {
  try {
    const { title, description, teacher, lessons } = req.body;

    const newCourse = new Course({
      title,
      description,
      teacher,
      lessons
    });

    await newCourse.save();
    res.status(201).json({ message: 'ኮርሱ በተሳካ ሁኔታ ተጭኗል! 📚', course: newCourse });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'ኮርሱን መጫን አልተቻለም፣ የሰርቨር ስህተት! ❌' });
  }
});

// 2. 📖 ሁሉንም ኮርሶች ማውጫ ኤፒአይ (ለተማሪዎች ዳሽቦርድ)
router.get('/all', async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 }); // አዳዲሶቹን መጀመሪያ ያመጣል
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'ኮርሶችን ማውጣት አልተቻለም ❌' });
  }
});

module.exports = router;