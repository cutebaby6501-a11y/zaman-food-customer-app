import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Home.css';
import PizzaSection from '../components/PizzaSection';
import WingsSection from '../components/WingsSection';
import BurgerSection from '../components/BurgerSection';
import DealsSection from '../components/DealsSection';
import Cart from '../components/Cart';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const customerId = localStorage.getItem('customerId');

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  if (!customerId) {
    window.location.href = '/login';
    return null;
  }

  return (
    <div className="home-container">
      <header className="navbar">
        <h1>🍕 Zaman Food Order</h1>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search food..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="cart-btn" onClick={() => setCartOpen(!cartOpen)}>
          🛒 Cart ({cart.length})
        </button>
        <button className="logout-btn" onClick={() => {
          localStorage.removeItem('token');
          localStorage.removeItem('customerId');
          window.location.href = '/login';
        }}>Logout</button>
      </header>

      <div className="content">
        {cartOpen && <Cart items={cart} onRemove={removeFromCart} />}
        
        <div className="sections">
          <PizzaSection searchQuery={searchQuery} onAddToCart={addToCart} />
          <WingsSection searchQuery={searchQuery} onAddToCart={addToCart} />
          <BurgerSection searchQuery={searchQuery} onAddToCart={addToCart} />
          <DealsSection searchQuery={searchQuery} onAddToCart={addToCart} />
        </div>
      </div>

      <footer className="footer">
        <p>Zaman Technology - Developed by Sani Hashmi | 03117323373</p>
        <p>Package: com.zaman.food</p>
      </footer>
    </div>
  );
};

export default Home;