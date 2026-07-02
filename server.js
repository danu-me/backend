const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();


const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
// Routes ማገናኛ// Middleware
app.use(cors());
app.use(express.json());

// Routes ማገናኛ
app.use('/api/auth', require('./routes/auth'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/assignments', require('./routes/assignments')); 
app.use('/api/videos', require('./routes/videos'));
app.use('/api/tutorials', require('./routes/tutorials'));
app.use('/api/messages', require('./routes/messages'));
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/forms_db')
  .then(() => console.log('MongoDB Connected...'))
  .catch(err => console.log(err));

// Routes
app.get('/', (req, res) => {
  res.send('RISEUP Backend Server with Database is Running! 🚀');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is happily running on port ${PORT}`);
});