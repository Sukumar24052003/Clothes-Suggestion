// client/src/pages/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password2: ''
    });

    const navigate = useNavigate();

    const { name, email, password, password2 } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        if (password !== password2) {
            alert('Passwords do not match');
        } else {
            try {
                const res = await api.post('/auth/register', { name, email, password });
                localStorage.setItem('token', res.data.token);
                alert('Registration Successful! Redirecting to Home.');
                navigate('/');
            } catch (err) {
                console.error(err.response ? err.response.data : err);
                alert('Registration failed: ' + (err.response?.data?.msg || 'Server error'));
            }
        }
    };

    return (
        <div className="auth-form card-shadow animated-entry">
            <h1>✍️ Sign Up</h1>
            <p className="lead">Create Your Account</p>
            <form onSubmit={onSubmit}>
                <input type="text" placeholder="Name" name="name" value={name} onChange={onChange} required />
                <input type="email" placeholder="Email Address" name="email" value={email} onChange={onChange} required />
                <input type="password" placeholder="Password" name="password" value={password} onChange={onChange} minLength="6" required />
                <input type="password" placeholder="Confirm Password" name="password2" value={password2} onChange={onChange} minLength="6" required />
                <button type="submit" className="btn-success">Register</button>
            </form>
            <p className="my-1">
                Already have an account? <Link to="/login">Sign In</Link>
            </p>
        </div>
    );
};

export default Register;