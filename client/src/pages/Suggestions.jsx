// client/src/pages/Suggestions.jsx
import React, { useState, useEffect, useCallback } from 'react';
import api from '../api';
import SuggestionCard from '../components/SuggestionCard';

const Suggestions = () => {
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // State to force a re-fetch of suggestions after logging an outfit
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const fetchSuggestions = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await api.get('/suggestions');
            setSuggestions(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err.response ? err.response.data : err);
            setError(err.response?.data?.msg || 'Failed to fetch suggestions. Check if you have enough clothes.');
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchSuggestions();
    }, [fetchSuggestions, refreshTrigger]); // Re-run on trigger

    const handleOutfitWorn = () => {
        // Incrementing state value forces the useEffect hook to re-run
        setRefreshTrigger(prev => prev + 1);
    };

    if (loading) {
        return <h1 className="loading-message">Generating Daily Suggestions... ⚙️</h1>;
    }
    
    if (error) {
        return <h1 className="error-message">🛑 Error: {error}</h1>;
    }

    return (
        <div className="suggestions-page container animated-entry">
            <h1>Daily Outfit Suggestions ☀️</h1>
            <p className="lead-text">Here are your three unique, least-recently-worn outfit combinations for today:</p>
            
            <div className="suggestions-grid">
                {suggestions.length > 0 ? (
                    suggestions.map((suggestion) => (
                        <SuggestionCard 
                            key={suggestion.priority} 
                            suggestion={suggestion} 
                            onWearOutfit={handleOutfitWorn} // Pass handler
                        />
                    ))
                ) : (
                    <h2 className="empty-inventory-message">No unique suggestions could be generated. Try adding more clothes!</h2>
                )}
            </div>
        </div>
    );
};

export default Suggestions;