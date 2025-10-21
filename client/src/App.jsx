// client/src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Register from './pages/Register';
import Login from './pages/Login';
import LandingPage from './pages/LandingPage';
import Inventory from './pages/Inventory';
import Suggestions from './pages/Suggestions';
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          
          {/* Protected Routes */}
          <Route path="/" element={<PrivateRoute />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/suggestions" element={<Suggestions />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;