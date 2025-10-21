// server/routes/suggestions.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const ClothingItem = require('../models/ClothingItem');

// @route   GET api/suggestions
// @desc    Get daily outfit suggestions (Priority 1, 2, 3)
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const userId = req.user.id;
        const topTypes = ['Shirt', 'T-shirt'];
        const bottomTypes = ['Jeans', 'Pants'];
        const MAX_SUGGESTIONS = 3;

        // 1. Get ALL clothing items, sorted by 'lastWorn' (ascending: oldest first)
        const allItems = await ClothingItem.find({ user: userId }).sort({ lastWorn: 1 });

        const topItems = allItems.filter(item => topTypes.includes(item.type));
        const bottomItems = allItems.filter(item => bottomTypes.includes(item.type));

        let suggestions = [];
        let usedTopIds = new Set();
        let usedBottomIds = new Set();

        // 2. Generation Logic (Prioritizing minimum repetition and uniqueness)
        for (let top of topItems) {
            if (suggestions.length >= MAX_SUGGESTIONS) break;
            if (usedTopIds.has(top._id.toString())) continue;

            for (let bottom of bottomItems) {
                if (usedBottomIds.has(bottom._id.toString())) continue;

                // Simple Color Clash Prevention (e.g., don't suggest same color top/bottom)
                // Use a more flexible check: color should not be 'equal' in a simple sense
                if (top.color.toLowerCase() === bottom.color.toLowerCase()) {
                     continue; 
                }
                
                // Found a unique, prioritized combination!
                suggestions.push({
                    priority: suggestions.length + 1,
                    top: { id: top._id, type: top.type, color: top.color, imagePath: top.imagePath },
                    bottom: { id: bottom._id, type: bottom.type, color: bottom.color, imagePath: bottom.imagePath }
                });

                usedTopIds.add(top._id.toString());
                usedBottomIds.add(bottom._id.toString());
                break; // Move to the next least-worn top for the next suggestion
            }
        }
        
        // 3. IMPORTANT: Removed the automatic lastWorn update from the GET request.
        // The update is now handled by the separate PUT /wear endpoint below.

        res.json(suggestions);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// @route   PUT api/suggestions/wear
// @desc    Mark suggested outfit as worn today
// @access  Private
router.put('/wear', auth, async (req, res) => {
    const { topId, bottomId } = req.body;
    const userId = req.user.id;

    if (!topId || !bottomId) {
        return res.status(400).json({ msg: 'Missing topId or bottomId' });
    }

    const itemIds = [topId, bottomId];
    const today = new Date();

    try {
        // Update both items' lastWorn date to today
        const result = await ClothingItem.updateMany(
            { _id: { $in: itemIds, user: userId } },
            { $set: { lastWorn: today } }
        );

        if (result.modifiedCount === 2) {
            res.json({ msg: 'Outfit logged as worn successfully.' });
        } else {
            // This case might happen if one or both IDs don't belong to the user or don't exist
            res.status(404).json({ msg: 'One or both clothing items not found or do not belong to the user.' });
        }

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;