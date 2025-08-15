import React, { useState, useEffect } from "react";
import "./ThemeToggle.css";

export default function ThemeToggle() {
  // Initialize from localStorage or default to light mode
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("darkTheme") === "true"
  );

  // Apply theme and store in localStorage
  useEffect(() => {
    document.body.classList.toggle("dark-theme", isDark);
    localStorage.setItem("darkTheme", isDark);
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className="theme-toggle-container">
      {/* Slider Switch */}
      <label className="switch">
        <input type="checkbox" checked={isDark} onChange={toggleTheme} />
        <span className="slider">
          <span className="icon sun">☀️</span>
          <span className="icon moon">🌙</span>
        </span>
      </label>

      {/* Optional Button */}
      <button onClick={toggleTheme} style={{ marginLeft: "15px" }}>
        {isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      </button>
    </div>
  );
}
