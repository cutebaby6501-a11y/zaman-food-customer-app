import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Section.css';

const BurgerSection = ({ searchQuery, onAddToCart }) => {
  const [burgers, setBurgers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBurgers();
  }, []);

  const fetchBurgers = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/burgers');
      setBurgers(response.data);
      setLoading(false);
    } catch (error) {
      console.log('Error fetching burgers:', error);
      setLoading(false);
    }
  };

  const filteredBurgers = burgers.filter(b =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="section">
      <h2>🍔 Burgers</h2>
      {loading ? (
        <p>Loading burgers...</p>
      ) : (
        <div className="items-grid">
          {filteredBurgers.map((burger) => (
            <div key={burger._id} className="item-card">
              <img src={burger.image || 'https://via.placeholder.com/200'} alt={burger.name} />
              <h3>{burger.name}</h3>
              <p className="price">Rs.{burger.price}</p>
              {burger.discount?.active && (
                <div className="discount-badge">{burger.discount.percentage}% OFF</div>
              )}
              <button className="order-btn" onClick={() => onAddToCart({ ...burger, quantity: 1 })}>
                📦 Order
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BurgerSection;