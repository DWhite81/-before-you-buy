// src/App.jsimport React, { useState, useEffect } from "react";
// src/App.js
import React from "react";
import ProductList from "./components/ProductList";
import ThemeToggle from "./components/ThemeToggle";
import "./styles/App.css"; // Assuming you have some global styles

export default function App() {
  return (
    <div>
      <ThemeToggle />
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>Shop Items</h1>
      <ProductList />
    </div>
  );
}
