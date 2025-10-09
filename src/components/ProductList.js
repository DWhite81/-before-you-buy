// src/components/ProductList.js
import React from "react";
import "./ProductList.css";

const sampleProducts = [
  {
    id: 1,
    name: "Backpacks",
    styles: [
      {
        id: 101,
        style: "Travel Backpack",
        options: [
          {
            id: 1,
            brand: "North Face",
            price: 79.99,
            image: "/images/backpack1.jpg",
          },
          {
            id: 2,
            brand: "Nike",
            price: 59.99,
            image: "/images/backpack2.jpg",
          },
          {
            id: 3,
            brand: "Adidas",
            price: 49.99,
            image: "/images/backpack3.jpg",
          },
        ],
      },
      {
        id: 102,
        style: "Laptop Backpack",
        options: [
          {
            id: 4,
            brand: "Samsonite",
            price: 89.99,
            image: "/images/backpack4.jpg",
          },
          {
            id: 5,
            brand: "SwissGear",
            price: 99.99,
            image: "/images/backpack5.jpg",
          },
          {
            id: 6,
            brand: "AmazonBasics",
            price: 39.99,
            image: "/images/backpack6.jpg",
          },
        ],
      },
    ],
  },
  {
    id: 2,
    name: "Headphones",
    styles: [
      {
        id: 201,
        style: "Over-Ear",
        options: [
          {
            id: 10,
            brand: "Sony",
            price: 199.99,
            image: "/images/headphones1.jpg",
          },
          {
            id: 11,
            brand: "Bose",
            price: 299.99,
            image: "/images/headphones2.jpg",
          },
          {
            id: 12,
            brand: "Sennheiser",
            price: 249.99,
            image: "/images/headphones3.jpg",
          },
        ],
      },
      {
        id: 202,
        style: "Wireless Earbuds",
        options: [
          {
            id: 13,
            brand: "Apple AirPods",
            price: 159.99,
            image: "/images/headphones4.jpg",
          },
          {
            id: 14,
            brand: "Samsung Galaxy Buds",
            price: 129.99,
            image: "/images/headphones5.jpg",
          },
          {
            id: 15,
            brand: "Jabra Elite",
            price: 139.99,
            image: "/images/headphones6.jpg",
          },
        ],
      },
      {
        id: 203,
        style: "Gaming Headset",
        options: [
          {
            id: 16,
            brand: "HyperX",
            price: 99.99,
            image: "/images/headphones7.jpg",
          },
          {
            id: 17,
            brand: "Logitech G",
            price: 119.99,
            image: "/images/headphones8.jpg",
          },
          {
            id: 18,
            brand: "Razer",
            price: 149.99,
            image: "/images/headphones9.jpg",
          },
        ],
      },
    ],
  },
];

function ProductList({ cartItems, setCartItems }) {
  const addToCart = (option, style, category) => {
    setCartItems([...cartItems, { ...option, style, category }]);
  };

  return (
    <div className="product-page">
      <h2 className="page-title">Compare Products</h2>
      {sampleProducts.map((category) => (
        <div key={category.id} className="product-category">
          <h2 className="category-title">{category.name}</h2>
          {category.styles.map((style) => (
            <div key={style.id} className="product-style">
              <h3 className="style-title">{style.style}</h3>
              <div className="product-grid">
                {style.options.map((option) => (
                  <div key={option.id} className="product-card">
                    <img
                      src={option.image}
                      alt={option.brand}
                      className="product-image"
                      onError={(e) => {
                        e.target.src =
                          "https://picsum.photos/200?random=" + option.id;
                      }}
                    />
                    <h4 className="product-brand">{option.brand}</h4>
                    <p className="product-price">${option.price}</p>
                    <button
                      className="add-to-cart-btn"
                      onClick={() =>
                        addToCart(option, style.style, category.name)
                      }
                    >
                      Add to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default ProductList;
