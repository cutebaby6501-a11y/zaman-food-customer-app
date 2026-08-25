import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Section.css';

const DealsSection = ({ searchQuery, onAddToCart }) => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDeals();
  }, []);

  const fetchDeals = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/deals');
      setDeals(response.data);
      setLoading(false);
    } catch (error) {
      console.log('Error fetching deals:', error);
      setLoading(false);
    }
  };

  const filteredDeals = deals.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="section">
      <h2>🎁 Deals & Combos</h2>
      {loading ? (
        <p>Loading deals...</p>
      ) : (
        <div className="deals-carousel">
          {filteredDeals.map((deal) => (
            <div key={deal._id} className="deal-card">
              <div className="deal-header">
                <h3>{deal.name}</h3>
                <span className="deal-code">Code: {deal.dealCode}</span>
              </div>
              <img src={deal.image || 'https://via.placeholder.com/300'} alt={deal.name} />
              <div className="deal-items">
                {deal.items?.map((item, idx) => (
                  <p key={idx}>• {item.name} ({item.quantity}x)</p>
                ))}
              </div>
              <div className="deal-pricing">
                <p className="original">Original: Rs.{deal.originalPrice}</p>
                <p className="final">Now: Rs.{deal.price}</p>
                <p className="save">Save: Rs.{deal.discount}</p>
              </div>
              <button className="order-btn" onClick={() => onAddToCart({ ...deal, quantity: 1 })}>
                📦 Order Deal
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DealsSection;