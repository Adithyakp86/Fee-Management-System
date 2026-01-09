import React from 'react';
import '../App.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About Us</h3>
            <p>A comprehensive fee management solution designed to streamline financial operations for educational institutions.</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home" onClick={(e) => { e.preventDefault(); }}>Home</a></li>
              <li><a href="#dashboard" onClick={(e) => { e.preventDefault(); }}>Dashboard</a></li>
              <li><a href="#students" onClick={(e) => { e.preventDefault(); }}>Students</a></li>
              <li><a href="#fees" onClick={(e) => { e.preventDefault(); }}>Fees</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact Info</h3>
            <p><i className="fas fa-envelope"></i> info@feemanagement.com</p>
            <p><i className="fas fa-phone"></i> +1 (555) 123-4567</p>
            <p><i className="fas fa-map-marker-alt"></i> New York, NY</p>
          </div>
          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="#" onClick={(e) => { e.preventDefault(); }}><i className="fab fa-facebook"></i></a>
              <a href="#" onClick={(e) => { e.preventDefault(); }}><i className="fab fa-twitter"></i></a>
              <a href="#" onClick={(e) => { e.preventDefault(); }}><i className="fab fa-linkedin"></i></a>
              <a href="#" onClick={(e) => { e.preventDefault(); }}><i className="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Fee Management System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;