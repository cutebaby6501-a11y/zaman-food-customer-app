import React, { useState } from 'react';
import axios from 'axios';
import './Cart.css';

const Cart = ({ items, onRemove }) => {
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [location, setLocation] = useState({ latitude: 0, longitude: 0 });
  const [loading, setLoading] = useState(false);

  const totalPrice = items.reduce((sum, item) => sum + (item.price || item.sizes?.[0]?.price || 0), 0);

  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      });
    }
  };

  const handleOrder = async () => {
    if (!deliveryAddress) {
      alert('Please enter delivery address');
      return;
    }
    if (items.length === 0) {
      alert('Cart is empty');
      return;
    }

    setLoading(true);
    try {
      const customerId = localStorage.getItem('customerId');
      const response = await axios.post('http://localhost:5000/api/orders/create', {
        customerId,
        items,
        totalPrice,
        location,
        deliveryAddress
      });

      alert('Order placed successfully! Admin will contact you on WhatsApp.');
      window.location.reload();
    } catch (error) {
      alert('Error placing order: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <div className="cart-sidebar">
      <h2>🛒 Your Cart</h2>
      
      {items.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item, idx) => (
              <div key={idx} className="cart-item">
                <div>
                  <p>{item.name}</p>
                  <p className="item-price">Rs.{item.price || item.sizes?.[0]?.price || 0}</p>
                </div>
                <button onClick={() => onRemove(idx)} className="remove-btn">×</button>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <h3>Total: Rs.{totalPrice}</h3>
          </div>

          <div className="delivery-section">
            <label>
              <input
                type="text"
                placeholder="Enter delivery address"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
              />
            </label>
            <button className="location-btn" onClick={getLocation}>
              📍 Get My Location
            </button>
            {location.latitude !== 0 && (
              <p className="location-info">Location: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}</p>
            )}
            <button
              className="checkout-btn"
              onClick={handleOrder}
              disabled={loading}
            >
              {loading ? 'Processing...' : '✅ Place Order'}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;