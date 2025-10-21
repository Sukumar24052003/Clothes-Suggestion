// client/src/components/Navbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const logout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    const authLinks = (
        <>
            <li><Link to="/">➕ Add Clothes</Link></li>
            <li><Link to="/inventory">📦 Inventory</Link></li>
            <li><Link to="/suggestions">✨ Suggestions</Link></li>
            <li><a onClick={logout} href="#!">👋 Logout</a></li>
        </>
    );

    const guestLinks = (
        <>
            <li><Link to="/register">✍️ Register</Link></li>
            <li><Link to="/login">🔑 Login</Link></li>
        </>
    );

    return (
        <nav className="navbar bg-primary">
            <h1><Link to={token ? '/' : '/login'}>👕 Clothes Suggestion App</Link></h1>
            <ul>
                {token ? authLinks : guestLinks}
            </ul>
        </nav>
    );
};

export default Navbar;