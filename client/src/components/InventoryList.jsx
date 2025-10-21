// client/src/components/InventoryList.jsx
import React from 'react';
import api from '../api';

const InventoryList = ({ title, items, onItemDeleted }) => {
    const API_BASE = 'http://localhost:5000/';

    const handleDelete = async (itemId, itemName) => {
        if (window.confirm(`Are you sure you want to permanently delete the ${itemName} item?`)) {
            try {
                // Assuming the server has a DELETE /api/inventory/:id endpoint
                await api.delete(`/inventory/${itemId}`);
                alert('Item deleted successfully!');
                onItemDeleted(); // Notify parent to re-fetch inventory
            } catch (error) {
                console.error('Error deleting item:', error.response?.data?.msg || error.message);
                alert('Failed to delete item: ' + (error.response?.data?.msg || 'Server error'));
            }
        }
    };

    return (
        <div className="inventory-list card-shadow animated-entry">
            <h2>{title} ({items.length})</h2>
            <table className="inventory-table">
                <thead>
                    <tr>
                        <th style={{ width: '80px' }}>Image</th>
                        <th>Color</th>
                        <th>Last Worn</th>
                        <th style={{ width: '50px' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map(item => (
                        <tr key={item._id} className="inventory-row">
                            <td>
                                <img
                                    // Use the base URL plus the imagePath from the server
                                    src={`${API_BASE}${item.imagePath}`}
                                    alt={item.type}
                                    className="inventory-image"
                                />
                            </td>
                            <td><span className="color-tag" style={{ backgroundColor: item.color.toLowerCase() }}></span>{item.color}</td>
                            <td>
                                {item.lastWorn
                                    ? new Date(item.lastWorn).toLocaleDateString()
                                    : 'Never'}
                            </td>
                            <td>
                                <button 
                                    className="delete-btn"
                                    onClick={() => handleDelete(item._id, item.type)}
                                    aria-label={`Delete ${item.type} item`}
                                >
                                    🗑️
                                </button>
                            </td>
                        </tr>
                    ))}
                    {items.length === 0 && (
                        <tr>
                            <td colSpan="4" className="empty-inventory-message">No {title.split(' ')[2]} found in inventory.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default InventoryList;