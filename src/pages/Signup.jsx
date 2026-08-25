import React, { useState } from 'react';
import axios from 'axios';
import './Auth.css';

const Signup = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: ''
  });
  const [customerId, setCustomerId] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/auth/signup', formData);
      setCustomerId(response.data.customerId);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('customerId', response.data.customerId);
      alert(`Signup successful! Your Customer ID: ${response.data.customerId}`);
      window.location.href = '/home';
    } catch (error) {
      alert('Signup failed: ' + error.response?.data?.message);
    }
    setLoading(false);
  };

  return (
    <div className="auth-container signup-page">
      <div className="auth-card">
        <h1>🍕 Zaman Food Order</h1>
        <h2>Sign Up</h2>
        <form onSubmit={handleSignup}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
        <p>Already have an account? <a href="/login">Login here</a></p>
        <footer className="auth-footer">Developed by Sani Hashmi | 03117323373</footer>
      </div>
    </div>
  );
};

export default Signup;