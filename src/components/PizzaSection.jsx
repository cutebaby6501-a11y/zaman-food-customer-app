import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Section.css';

const PizzaSection = ({ searchQuery, onAddToCart }) => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPizzas();
  }, []);

  const fetchPizzas = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/pizza');
      setPizzas(response.data);
      setLoading(false);
    } catch (error) {
      console.log('Error fetching pizzas:', error);
      setLoading(false);
    }
  };

  const filteredPizzas = pizzas.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="section">
      <h2>🍕 Pizza</h2>
      {loading ? (
        <p>Loading pizzas...</p>
      ) : (
        <div className="items-grid">
          {filteredPizzas.map((pizza) => (
            <div key={pizza._id} className="item-card">
              <img src={pizza.image || 'https://via.placeholder.com/200'} alt={pizza.name} />
              <h3>{pizza.name}</h3>
              <div className="sizes">
                {pizza.sizes.map((size, idx) => (
                  <button key={idx} className="size-btn">
                    {size.size}: Rs.{size.price}
                  </button>
                ))}
              </div>
              {pizza.discount?.active && (
                <div className="discount-badge">{pizza.discount.percentage}% OFF</div>
              )}
              <button className="order-btn" onClick={() => onAddToCart({ ...pizza, quantity: 1 })}>
                📦 Order
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PizzaSection;