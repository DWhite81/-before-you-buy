import React from "react";
import { useNavigate } from "react-router-dom";
import "./CheckoutPage.css";

const CheckoutPage = ({ cartItems, clearCart }) => {
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    // ✅ Pass the current cart items to OrderComplete page
    navigate("/order-complete", { state: { orderItems: cartItems } });

    // ✅ Clear the cart AFTER navigation (slight delay)
    setTimeout(() => clearCart(), 100);
  };

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>

      {cartItems.length > 0 ? (
        <ul>
          {cartItems.map((item, index) => (
            <li key={index}>
              {item.name} - ${item.price}
            </li>
          ))}
        </ul>
      ) : (
        <p>Your cart is empty.</p>
      )}

      <button onClick={handlePlaceOrder} className="place-order-btn">
        Place Order
      </button>
    </div>
  );
};

export default CheckoutPage;
