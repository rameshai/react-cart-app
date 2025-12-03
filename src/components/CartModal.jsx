import React from "react";
import "./CartModal.css";

export default function CartModal({ cart, close, removeItem }) {
  return (
    <div className="cart-overlay">
      <div className="cart-modal">
        <button className="close-btn" onClick={close}>×</button>
        <h2>Your Cart ({cart.length})</h2>
        {cart.length === 0 && <p>Your cart is empty.</p>}
        {cart.map((item, index) => (
          <div key={index} className="cart-item">
            <span>{item.name}</span>
            <span>₹{item.price}</span>
            <button className="remove" onClick={() => removeItem(index)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}
