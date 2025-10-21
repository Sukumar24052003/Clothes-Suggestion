// server/models/ClothingItem.js
const mongoose = require('mongoose');

const ClothingItemSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true,
  },
  type: { // 'Shirt', 'T-shirt', 'Jeans', 'Pants'
    type: String,
    required: true,
    enum: ['Shirt', 'T-shirt', 'Jeans', 'Pants'], 
  },
  color: { // Simplified: determined by image analysis placeholder
    type: String, 
    required: true,
  },
  imagePath: { // Path to the uploaded image in the 'uploads' folder
    type: String,
    required: true,
  },
  lastWorn: {
    type: Date,
    default: null, // Used for suggestion repetition logic
  },
  active: { // Feature 4: For archiving/seasonal control
    type: Boolean,
    default: true,
  },
  addedDate: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model('clothingItem', ClothingItemSchema);