import React, { useState } from "react";
import "../styles/ProductList.css";

export default function ProductList() {
  const products = [
    {
      id: 1,
      name: "Product A",
      description: "This is product A's description.",
      price: 29.99,
      image: "https://picsum.photos/300/200?random=1",
    },
    {
      id: 2,
      name: "Product B",
      description: "This is product B's description.",
      price: 49.99,
      image: "https://picsum.photos/300/200?random=2",
    },
    {
      id: 3,
      name: "Product C",
      description: "This is product C's description.",
      price: 19.99,
      image: "https://picsum.photos/300/200?random=3",
    },
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);

  const openModal = (product) => {
    setSelectedProduct(product);
    document.body.classList.add("modal-open");
  };

  const closeModal = () => {
    setSelectedProduct(null);
    document.body.classList.remove("modal-open");
  };

  return (
    <div>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
              className="product-img"
            />
            <h3>{product.name}</h3>
            <p>${product.price.toFixed(2)}</p>
            <button onClick={() => openModal(product)}>View Details</button>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal}>
              &times;
            </button>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="modal-img"
            />
            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.description}</p>
            <p>
              <strong>Price:</strong> ${selectedProduct.price.toFixed(2)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
