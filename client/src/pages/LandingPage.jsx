// client/src/pages/LandingPage.jsx
import React, { useState, useRef } from 'react';
import api from '../api';

const LandingPage = () => {
    const [file, setFile] = useState(null);
    const [type, setType] = useState('Shirt'); // Default clothing type
    const [color, setColor] = useState(''); // Placeholder for detected color
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
        }
    }

    const handleUpload = async (e) => {
        e.preventDefault();

        if (!file) return alert("Please select a file first.");

        const formData = new FormData();
        formData.append('clothingImage', file); 
        formData.append('type', type); 
        formData.append('color', color || "Unknown"); 

        try {
            const res = await api.post('/inventory/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            alert(`Clothing item (${res.data.type}, Color: ${res.data.color}) saved successfully!`);
            setFile(null); // Clear form
            setColor('');
            if (fileInputRef.current) fileInputRef.current.value = ""; // Clear file input
        } catch (err) {
            console.error(err.response ? err.response.data : err);
            alert('Upload failed: ' + (err.response?.data?.msg || 'Server error'));
        }
    };

    const handleCameraClick = () => {
        alert("Opening Camera (Simulated). For actual access, use a mobile browser or specialized React library.");
        fileInputRef.current.click(); 
    };

    return (
        <div className="landing-page container animated-entry">
            <h1>📸 Add New Clothes to Your Inventory</h1>
            
            <div className="upload-options">
                <button type="button" onClick={handleCameraClick} className="btn-secondary">📸 Click a Photo</button>
                <button type="button" onClick={() => fileInputRef.current.click()} className="btn-primary">⬆️ Upload a Photo</button>
            </div>

            <hr className="divider"/>
            
            <form onSubmit={handleUpload} className="upload-form card-shadow">
                <input 
                    type="file" 
                    ref={fileInputRef} 
                    style={{ display: 'none' }} 
                    onChange={handleFileChange} 
                    accept="image/jpeg, image/png" 
                />
                
                {file && <p className="file-selected-info">File selected: <strong>{file.name}</strong></p>}

                <label htmlFor="type-select">1. Select Clothing Type:</label>
                <select id="type-select" value={type} onChange={(e) => setType(e.target.value)} required>
                    <option value="Shirt">Shirt</option>
                    <option value="T-shirt">T-shirt</option>
                    <option value="Jeans">Jeans</option>
                    <option value="Pants">Pants</option>
                </select>

                <label htmlFor="color-input">2. Input Main Color (e.g., "Blue", "Red"):</label>
                <input 
                    id="color-input"
                    type="text" 
                    placeholder="Main Color" 
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    required
                />


                <button type="submit" disabled={!file || !color} className="btn-success">💾 Save to Inventory</button>
            </form>
        </div>
    );
};

export default LandingPage;