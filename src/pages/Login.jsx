import React, { useState } from 'react';
import axios from 'axios';
import './Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', formData);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('customerId', response.data.customerId);
      alert(`Welcome ${response.data.user.name}!`);
      window.location.href = '/home';
    } catch (error) {
      alert('Login failed: ' + error.response?.data?.message);
    }
    setLoading(false);
  };

  return (
    <div className="auth-container login-page">
      <div className="auth-card">
        <h1>🍕 Zaman Food Order</h1>
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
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
            {loading ? 'Logging In...' : 'Login'}
          </button>
        </form>
        <p>Don't have an account? <a href="/signup">Sign up here</a></p>
        <footer className="auth-footer">Developed by Sani Hashmi | 03117323373</footer>
      </div>
    </div>
  );
};

export default Login;