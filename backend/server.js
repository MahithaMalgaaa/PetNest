const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Pet = require('./models/Pet'); // Import the schema we just made

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Allows React (port 3000) to talk to Node (port 5000)
app.use(express.json()); // Allows us to parse JSON data sent from frontend

// 1. Connect to MongoDB (Ensure MongoDB Compass/Community is running)
// If using MongoDB Atlas (Cloud), replace this URL with your cloud string
mongoose.connect('mongodb://127.0.0.1:27017/petnest')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// --- API ROUTES ---

// GET: Fetch all pets from database
app.get('/api/pets', async (req, res) => {
  try {
    const pets = await Pet.find().sort({ createdAt: -1 }); // Newest first
    res.json(pets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST: Add a new pet to database
app.post('/api/pets', async (req, res) => {
  const petData = req.body;
  
  // Create new pet based on our model
  const newPet = new Pet(petData);

  try {
    const savedPet = await newPet.save();
    res.status(201).json(savedPet);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Start Server
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));