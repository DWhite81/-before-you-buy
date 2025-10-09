// src/components/CheckoutPage.js
import React from "react";
import "./CheckoutPage.css";

function CheckoutPage({ cartItems }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="checkout-page">
      <h1 className="checkout-title">Checkout</h1>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          <ul className="checkout-list">
            {cartItems.map((item, index) => (
              <li key={index} className="checkout-item">
                <img
                  src={item.image}
                  alt={item.brand || item.name}
                  className="checkout-img"
                  onError={(e) => {
                    e.target.src = "https://picsum.photos/80?random=" + index;
                  }}
                />
                <div>
                  <h4>{item.brand || item.name}</h4>
                  {item.style && <p>{item.style}</p>}
                  <p>${item.price.toFixed(2)}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="checkout-total">Total: ${total.toFixed(2)}</p>
          <button className="place-order-btn">Place Order</button>
        </>
      )}
    </div>
  );
}

export default CheckoutPage;
