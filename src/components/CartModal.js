// src/components/CartModal.js
// src/components/CartModal.js
import React from "react";
import "./CartModal.css";

function CartModal({ cartItems, onClose, onCheckout, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-modal-overlay">
      <div className="cart-modal">
        <h2 className="cart-title">Your Cart</h2>

        {cartItems.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <>
            <ul className="cart-list">
              {cartItems.map((item, index) => (
                <li key={index} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.brand || item.name}
                    className="cart-img"
                    onError={(e) => {
                      e.target.src = "https://picsum.photos/80?random=" + index;
                    }}
                  />
                  <div className="cart-details">
                    <h4>{item.brand || item.name}</h4>
                    {item.style && <p className="cart-style">{item.style}</p>}
                    <p className="cart-price">${item.price.toFixed(2)}</p>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(index)}
                  >
                    ❌
                  </button>
                </li>
              ))}
            </ul>
            <p className="cart-total">Total: ${total.toFixed(2)}</p>
          </>
        )}

        <div className="cart-actions">
          <button className="close-btn" onClick={onClose}>
            Close
          </button>
          {cartItems.length > 0 && (
            <button className="checkout-btn" onClick={onCheckout}>
              Proceed to Checkout
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CartModal;
