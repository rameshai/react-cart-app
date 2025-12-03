import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ cartCount, openCart }) {
  const [openMenu, setOpenMenu] = useState(false);       // Dropdown for categories
  const [mobileOpen, setMobileOpen] = useState(false);   // Mobile menu toggle

  return (
    <nav className="nav-container">
      {/* Logo */}
      <h2 className="logo">QuickCart</h2>

      {/* Mobile Hamburger Button */}
      <div
        className="mobile-menu-btn"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        ☰
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links ${mobileOpen ? "mobile-open" : ""}`}>
        <li>
          <Link to="/" onClick={() => setMobileOpen(false)}>Products</Link>
        </li>
        <li>
          <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
        </li>

        {/* Dropdown */}
        <li
          className="dropdown"
          onMouseEnter={() => setOpenMenu(true)}
          onMouseLeave={() => setOpenMenu(false)}
          onClick={() => setOpenMenu(!openMenu)} // mobile toggle
        >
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

        {/* Cart Button */}
        <li>
          <button className="cart-btn" onClick={openCart}>
            🛒 Cart <span className="count">{cartCount}</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
