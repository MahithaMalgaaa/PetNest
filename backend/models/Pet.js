const mongoose = require('mongoose');

const PetSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  breed: { type: String, required: true },
  age: { type: String, required: true },
  location: { type: String, required: true },
  fee: { type: String, default: 'Free' },
  img: { type: String },
  ownerEmail: { type: String, required: true },
  story: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// This is the specific line your code was missing!
module.exports = mongoose.model('Pet', PetSchema);