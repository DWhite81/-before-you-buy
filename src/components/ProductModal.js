// src/components/ProductModal.js
import React from "react";
import "./ProductList.css";

export default function ProductModal({ product, onClose }) {
  if (!product) return null; // Safety check

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>

        <img src={product.image} alt={product.name} className="modal-img" />
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p>
          <strong>Price:</strong> ${product.price.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
