// client/src/pages/Login.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const navigate = useNavigate();

    const { email, password } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', { email, password });
            localStorage.setItem('token', res.data.token);
            alert('Login Successful! Welcome back.');
            navigate('/');
        } catch (err) {
            console.error(err.response ? err.response.data : err);
            alert('Login failed: ' + (err.response?.data?.msg || 'Server error'));
        }
    };

    return (
        <div className="auth-form card-shadow animated-entry">
            <h1>🔑 Sign In</h1>
            <p className="lead">Sign Into Your Account</p>
            <form onSubmit={onSubmit}>
                <input type="email" placeholder="Email Address" name="email" value={email} onChange={onChange} required />
                <input type="password" placeholder="Password" name="password" value={password} onChange={onChange} minLength="6" required />
                <button type="submit" className="btn-primary">Login</button>
            </form>
            <p className="my-1">
                Don't have an account? <Link to="/register">Sign Up</Link>
            </p>
        </div>
    );
};

export default Login;