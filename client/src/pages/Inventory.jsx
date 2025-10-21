// client/src/pages/Inventory.jsx
import React, { useState, useEffect, useCallback } from 'react';
import api from '../api';
import InventoryList from '../components/InventoryList';

const Inventory = () => {
  const [inventory, setInventory] = useState({});
  const [loading, setLoading] = useState(true);
  const types = ['Shirt', 'T-shirt', 'Jeans', 'Pants'];

  const fetchInventory = useCallback(async () => {
    setLoading(true);
    const newInventory = {};
    
    for (const type of types) {
      try {
        const res = await api.get(`/inventory/${type}`);
        newInventory[type] = res.data;
      } catch (error) {
        console.error(`Error fetching ${type}s:`, error.response?.data?.msg || error.message);
        newInventory[type] = [];
      }
    }
    setInventory(newInventory);
    setLoading(false);
  }, []); // Empty dependency array means this function is only created once

  useEffect(() => {
    fetchInventory();
  }, [fetchInventory]); // Depend on fetchInventory

  if (loading) {
    return <h1 className="loading-message">Loading Inventory... 🔄</h1>;
  }

  return (
    <div className="inventory-page container animated-entry">
      <h1>📦 Your Clothing Inventory</h1>
      
      {types.map(type => (
        <InventoryList 
          key={type}
          title={`${type}s List`}
          items={inventory[type] || []}
          onItemDeleted={fetchInventory} // Pass the re-fetch function
        />
      ))}
    </div>
  );
};

export default Inventory;