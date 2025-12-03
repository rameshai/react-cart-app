import React from "react";

const products = [
  { id: 1, name: "Rasgulla", price: 50 },
  { id: 2, name: "Jilebi", price: 30 },
  { id: 3, name: "Jangri", price: 40 },
];

export default function Products({ addToCart }) {
  return (
    <div className="products-page">
      <h1>Our Products</h1>
      <div className="products-grid">
        {products.map(p => (
          <div key={p.id} className="product-card">
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
