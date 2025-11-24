import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>🍕 FoodExpress</h3>
            <p>Delivering happiness and delicious meals to your doorstep since 2024.</p>
            <div className="social-links">
              <span>📘</span>
              <span>📷</span>
              <span>🐦</span>
              <span>💼</span>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
          
          <div className="footer-section">
            <h4>Categories</h4>
            <a href="#Pizza">Pizza</a>

            <a href="#burgers">Burgers</a>
            <a href="#sushi">Sushi</a>
            <a href="#pasta">Pasta</a>
            <a href="#salads">Healthy Food</a>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>📧 Mekdi@foodexpress.com</p>
            <p>📞 +251 980 536 095</p>
            <p>📍 123 Food Street, Bahir Dar, NY 10001</p>
            <p>🕒 Daily: 8:00 AM - 11:00 PM</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 FoodExpress. All rights reserved. | Made with ❤️ for food lovers</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;