import React from 'react';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <h2>KG SHUTTLE <span className="highlight">COURT</span></h2>
            <p>Elevate your game in Chennai's premier badminton facility.</p>
          </div>
          
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#training">Training & Schedule</a></li>
              <li><a href="#reviews">Reviews</a></li>
            </ul>
          </div>
          
          <div className="footer-social">
            <h3>Follow Us</h3>
            <div className="social-icons">
              {/* Add social links here if any */}
              <a href="#" className="social-icon">IG</a>
              <a href="#" className="social-icon">FB</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {year} KG Shuttle Court. All rights reserved.</p>
          <p className="designer-credit">Redesigned with ❤️ for a better experience</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
