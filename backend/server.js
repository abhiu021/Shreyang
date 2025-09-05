const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://shreyang-portfolio.vercel.app', 'https://www.shreyang-portfolio.vercel.app']
    : ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Shreyang Meghwal Portfolio API' });
});

// Contact endpoint (for future use)
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  // Here you can add email sending logic or save to database
  console.log('Contact form submission:', { name, email, message });
  res.json({ success: true, message: 'Message received successfully!' });
});

// MongoDB connection (optional for now, can be used later)
// mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/shreyang-portfolio', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true
// }).then(() => {
//   console.log('MongoDB connected');
// }).catch(err => {
//   console.error('MongoDB connection error:', err);
// });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
