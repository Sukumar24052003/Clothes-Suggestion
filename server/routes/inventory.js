// server/routes/inventory.js
const express = require('express');
const router = express.Router();
const fs = require('fs'); // For deleting the file
const path = require('path'); // For path operations
const auth = require('../middleware/authMiddleware'); 
const uploadAndValidate = require('../middleware/upload');
const ClothingItem = require('../models/ClothingItem');

// @route   POST api/inventory/upload
// @desc    Upload a new clothing item
// @access  Private
router.post(
  '/upload',
  auth, // Protect the route
  uploadAndValidate('clothingImage'), // Field name for the file upload (must match client)
  async (req, res) => {
    try {
      // req.body.type, req.body.color, and req.file.path are available due to middleware
      const { type, color } = req.body;
      // Clean path for client access, handles both Windows and Unix
      const imagePath = req.file.path.split('server' + path.sep)[1] || req.file.path; 
      
      const newItem = new ClothingItem({
        user: req.user.id,
        type, 
        color, 
        imagePath,
      });

      const item = await newItem.save();
      res.json(item);

    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   GET api/inventory/:type
// @desc    Get all items of a specific type (for inventory list)
// @access  Private
router.get(
    '/:type',
    auth,
    async (req, res) => {
        try {
            const { type } = req.params;
            const allowedTypes = ['Shirt', 'T-shirt', 'Jeans', 'Pants'];

            if (!allowedTypes.includes(type)) {
                return res.status(400).json({ msg: 'Invalid clothing type.' });
            }

            const items = await ClothingItem.find({ user: req.user.id, type: type }).sort({ addedDate: -1 });
            res.json(items);

        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server Error');
        }
    }
);

// @route   DELETE api/inventory/:id
// @desc    Delete a clothing item
// @access  Private
router.delete('/:id', auth, async (req, res) => {
    try {
        const item = await ClothingItem.findOne({ _id: req.params.id, user: req.user.id });

        if (!item) {
            return res.status(404).json({ msg: 'Clothing item not found' });
        }

        // 1. Delete the item's image file from the server
        const fullPath = path.join(__dirname, '..', item.imagePath);
        if (fs.existsSync(fullPath)) {
            fs.unlinkSync(fullPath);
        }

        // 2. Delete the item from the database
        await item.deleteOne();

        res.json({ msg: 'Clothing item removed' });
    } catch (err) {
        console.error(err.message);
        // Check for invalid ID format
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Item not found' });
        }
        res.status(500).send('Server Error');
    }
});

module.exports = router;