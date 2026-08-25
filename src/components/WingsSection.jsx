import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Section.css';

const WingsSection = ({ searchQuery, onAddToCart }) => {
  const [wings, setWings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWings();
  }, []);

  const fetchWings = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/wings');
      setWings(response.data);
      setLoading(false);
    } catch (error) {
      console.log('Error fetching wings:', error);
      setLoading(false);
    }
  };

  const filteredWings = wings.filter(w =>
    w.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="section">
      <h2>🍗 Wings & Sides</h2>
      {loading ? (
        <p>Loading wings...</p>
      ) : (
        <div className="items-grid">
          {filteredWings.map((item) => (
            <div key={item._id} className="item-card">
              <img src={item.image || 'https://via.placeholder.com/200'} alt={item.name} />
              <h3>{item.name}</h3>
              <p className="price">Rs.{item.price}</p>
              {item.discount?.active && (
                <div className="discount-badge">{item.discount.percentage}% OFF</div>
              )}
              <button className="order-btn" onClick={() => onAddToCart({ ...item, quantity: 1 })}>
                📦 Order
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WingsSection;