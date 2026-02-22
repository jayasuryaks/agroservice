import React from 'react';

const Footer = () => (
  <footer className="app-footer" role="contentinfo">
    <div className="footer-container">
      <div className="footer-contact-details">
        <div className="footer-contact">
          <a href="mailto:agroserviceirinjalakuda@gmail.com">agroserviceirinjalakuda@gmail.com</a>
          <span className="footer-contact-divider">|</span>
          <a href="https://wa.me/9746165449" target="_blank">+91 9746165449</a>
          <span className="footer-contact-divider">|</span>
          <a href="tel:04802822616">04802822616</a>
        </div>
        <div className="footer-address">
            <p><strong>Location:</strong> <a href="https://maps.app.goo.gl/MPFGRpqYc4xuQdaB6" target="_blank" rel="noopener noreferrer">Karshika Savana Kendram, Irinjalakuda Block P.O, Madayikonam, Mapranam, Thrissur - 680712</a></p>
            <p><strong>Hours:</strong> 10:00 AM - 5:00 PM</p>
        </div>
      </div>
      <nav className="footer-nav" aria-label="Footer Navigation">
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#future">Future Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <p className="copyright">
        &copy; {new Date().getFullYear()} AgroService. All Rights Reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
