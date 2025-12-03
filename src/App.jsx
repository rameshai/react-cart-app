import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import CartModal from "./components/CartModal";

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <Router>
      <Navbar cartCount={cart.length} openCart={() => setShowCart(true)} />

      <Routes>
        <Route path="/" element={<Products addToCart={addToCart} />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {showCart && (
        <CartModal
          cart={cart}
          close={() => setShowCart(false)}
        />
      )}
    </Router>
  );
}

export default App;
