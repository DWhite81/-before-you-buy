import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3 className="footer-logo">🛍 Before You Buy</h3>
        <p className="footer-tagline">Compare. Choose. Shop Smart.</p>

        <div className="footer-socials">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <FaTwitter />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
        </div>

        <p className="footer-credit">
          © {new Date().getFullYear()} Before You Buy. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
