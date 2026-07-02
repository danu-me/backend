const express = require('express');
const router = express.Router();
const User = require('../models/User');

// 📝 1. የመመዝገቢያ ኤፒአይ (Register Route)
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, secretCode } = req.body;

    // 🔒 መምህር ለመሆን ከሞከረ የጋራውን ሚስጥራዊ ኮድ ከ .env ላይ ያረጋግጣል
    if (role === 'teacher') {
      if (secretCode !== process.env.TEACHER_SECRET_CODE) {
        return res.status(400).json({ message: '❌ የተሳሳተ መምህር ማረጋገጫ ሚስጥር!' });
      }
    }

    // ኢሜይሉ ከዚህ በፊት የተመዘገበ መሆኑን ማረጋገጥ
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'ይህ ኢሜይል ቀደም ብሎ ተመዝግቧል! ❌' });
    }

    // አዲስ ተጠቃሚ ማዘጋጀት
    user = new User({
      name,
      email,
      password,
      role: role || 'student'
    });

    await user.save();
    res.status(201).json({ message: 'ተጠቃሚው በተሳካ ሁኔታ ተመዝግቧል! 🎉', user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'የሰርቨር ስህተት አጋጥሟል ❌' });
  }
});

// 🔑 2. የሎግ跨ን ኤፒአይ (Login Route)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 👑 የአሚራ (Admin) መለያ ማረጋገጫ - ከ .env ሚስጥር ብቻ ያነባል
    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
      return res.json({
        message: '👑 እንኳን ደህና መጡ ዋና ዳይሬክተር አሚራ!',
        user: {
          id: 'admin_static_id',
          name: 'Amira (Director)',
          email: process.env.ADMIN_EMAIL,
          role: 'admin'
        }
      });
    }

    // ለተማሪዎች እና መምህራን መደበኛ ሎግኢን ማረጋገጫ
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'ይህ ኢሜይል አልተመዘገበም! ❌' });
    }

    if (user.password !== password) {
      return res.status(400).json({ message: 'የተሳሳተ የይለፍ ቃል! ❌' });
    }

    res.json({
      message: 'እንኳን ደህና መጡ! 🎉',
      user: {
        id: user._id, 
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'የሰርቨር ስህተት አጋጥሟል ❌' });
  }
});

module.exports = router;