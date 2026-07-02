const express = require('express');
const router = express.Router();
const Video = require('../models/Video');

// ➕ 1. አዲስ ቪዲዮ መጫኛ (Post Video)
router.post('/add', async (req, res) => {
  try {
    const { title, link, postedBy } = req.body;

    const newVideo = new Video({
      title,
      link,
      postedBy
    });

    await newVideo.save();
    res.status(201).json({ message: '📹 አዲሱ የቪዲዮ ትምህርት በተሳካ ሁኔታ ተቀምጧል!', video: newVideo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: '❌ ቪዲዮውን መጫን አልተቻለም፣ የሰርቨር ስህተት!' });
  }
});

// 📖 2. ሁሉንም ቪዲዮዎች ማውጫ (Get All Videos)
router.get('/all', async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 }); // አዳዲሶቹን ከላይ ያደርጋል
    res.json(videos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: '❌ ቪዲዮዎችን ከዳታቤዝ ማውጣት አልተቻለም!' });
  }
});

module.exports = router;