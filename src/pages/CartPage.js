import React from "react";
import { Link } from "react-router-dom";
import "./CartPage.css";

function CartPage({ cartItems, removeFromCart }) {
  // Calculate total price
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty 🛒</p>
          <Link to="/">
            <button className="btn">Go Shopping</button>
          </Link>
        </div>
      ) : (
        <>
          <ul className="cart-list">
            {cartItems.map((item, index) => (
              <li key={index} className="cart-item">
                <img
                  src={item.image}
                  alt={item.name || item.brand}
                  className="cart-img"
                  onError={(e) => {
                    e.target.src = "https://picsum.photos/80?random=" + index;
                  }}
                />
                <div className="cart-details">
                  <h4>{item.name || item.brand}</h4>
                  {item.style && <p className="cart-style">{item.style}</p>}
                  <p className="cart-price">${item.price.toFixed(2)}</p>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(index)}
                >
                  ❌ Remove
                </button>
              </li>
            ))}
          </ul>

          <p className="cart-total">Total: ${total.toFixed(2)}</p>

          <Link to="/checkout">
            <button className="btn checkout-btn">Proceed to Checkout</button>
          </Link>
        </>
      )}
    </div>
  );
}

export default CartPage;
