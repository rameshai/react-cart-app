import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ cartCount, openCart }) {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <nav className="nav-container">
      <h2 className="logo">QuickCart</h2>
      <ul className="nav-links">
        <li><Link to="/">Products</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li className="dropdown" onMouseEnter={() => setOpenMenu(true)} onMouseLeave={() => setOpenMenu(false)}>
          <span className="dropdown-title">Categories ▾</span>
          {openMenu && (
            <div className="dropdown-content">
              <a href="#">Clothing</a>
              <a href="#">Footwear</a>
              <a href="#">Electronics</a>
              <a href="#">Accessories</a>
            </div>
          )}
        </li>
        <li>
          <button className="cart-btn" onClick={openCart}>
            🛒 Cart <span className="count">{cartCount}</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
