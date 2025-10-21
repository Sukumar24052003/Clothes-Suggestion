// client/src/components/SuggestionCard.jsx
import React, { useState } from 'react';
import api from '../api';

const SuggestionCard = ({ suggestion, onWearOutfit }) => {
    const API_BASE = 'http://localhost:5000/';
    const [isWorn, setIsWorn] = useState(false);

    if (!suggestion.top || !suggestion.bottom) return null;
    
    // Items used for the wear functionality
    const topItemId = suggestion.top.id;
    const bottomItemId = suggestion.bottom.id;

    const handleWearOutfit = async () => {
        if (isWorn) return; // Prevent double click

        try {
            // New API endpoint to mark the outfit as worn
            await api.put('/suggestions/wear', { 
                topId: topItemId, 
                bottomId: bottomItemId 
            });
            setIsWorn(true);
            alert('Outfit logged as worn! Your inventory dates have been updated.');
            onWearOutfit(); // Optional: A callback to notify parent if needed
        } catch (err) {
            console.error('Failed to log outfit:', err.response?.data?.msg || err.message);
            alert('Could not log outfit as worn. Please try again.');
        }
    };

    return (
        <div className={`suggestion-card priority-${suggestion.priority} card-shadow animated-fade-in`}>
            <h3>✨ Suggestion Priority {suggestion.priority}</h3>
            
            <div className="outfit-details">
                {/* TOP ITEM */}
                <div className="item-container">
                    <h4>Top: {suggestion.top.type}</h4>
                    <span className="item-color">{suggestion.top.color}</span>
                    <img 
                        src={`${API_BASE}${suggestion.top.imagePath}`} 
                        alt={suggestion.top.type} 
                        className="suggestion-image"
                    />
                </div>
                
                {/* BOTTOM ITEM */}
                <div className="item-container">
                    <h4>Bottom: {suggestion.bottom.type}</h4>
                    <span className="item-color">{suggestion.bottom.color}</span>
                    <img 
                        src={`${API_BASE}${suggestion.bottom.imagePath}`} 
                        alt={suggestion.bottom.type} 
                        className="suggestion-image"
                    />
                </div>
            </div>
            
            <button 
                onClick={handleWearOutfit} 
                className={`wear-button ${isWorn ? 'worn' : ''}`}
                disabled={isWorn}
            >
                {isWorn ? '✅ Worn Today!' : '👕 Wear This Outfit'}
            </button>

            <p className="note">
                * This combination minimizes repetition based on past usage.
            </p>
        </div>
    );
};

export default SuggestionCard;