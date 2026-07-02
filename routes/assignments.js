const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');

// ➕ 1. አዲስ አሳይመንት መጫኛ (Post Route)
router.post('/add', async (req, res) => {
  try {
    const { title, description, deadline, postedBy } = req.body;

    const newAssignment = new Assignment({
      title,
      description,
      deadline,
      postedBy
    });

    await newAssignment.save();
    res.status(201).json({ message: '🎉 አሳይመንቱ በተሳካ ሁኔታ ዳታቤዝ ውስጥ ተቀምጧል!', assignment: newAssignment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: '❌ አሳይመንቱን መጫን አልተቻለም፣ የሰርቨር ስህተት!' });
  }
});

// 📖 2. ሁሉንም አሳይመንቶች ማውጫ (Get Route)
router.get('/all', async (req, res) => {
  try {
    const assignments = await Assignment.find().sort({ createdAt: -1 }); // አዳዲሶቹን ከላይ ያደርጋል
    res.json(assignments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: '❌ አሳይመንቶችን ከዳታቤዝ ማውጣት አልተቻለም!' });
  }
});

module.exports = router;