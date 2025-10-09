// src/components/Navbar.js
import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ cartItems }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        🛍 Before You Buy
      </Link>

      <div className="nav-right">
        <Link to="/cart" className="cart-link">
          🛒
          {cartItems.length > 0 && (
            <span className="cart-count">{cartItems.length}</span>
          )}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
