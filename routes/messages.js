const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// 💬 1. አዲስ መልእክት መላኪያ (Send Message)
router.post('/send', async (req, res) => {
  try {
    const { sender, role, text } = req.body;
    const newMessage = new Message({ sender, role, text });
    await newMessage.save();
    res.status(201).json({ message: '✅ መልእክቱ ተልኳል!', data: newMessage });
  } catch (error) {
    res.status(500).json({ message: '❌ መልእክት መላክ አልተቻለም!' });
  }
});

// 📖 2. ሁሉንም መልእክቶች ማውጫ (Get All Messages)
router.get('/all', async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: 1 }); // የቆዩት ከላይ፣ አዲሱ ከታች እንዲሰለፍ
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: '❌ መልእክቶችን ማውጣት አልተቻለም!' });
  }
});

module.exports = router;