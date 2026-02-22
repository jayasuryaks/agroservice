import React from 'react';
import { Link } from 'react-router-dom';
import officialLogo from '../assets/official_logo.png';

const Header = () => (
  <>
    <header role="banner">
      <nav
        className="navbar navbar-expand-lg navbar-dark fixed-top"
        style={{ backgroundColor: 'var(--primary-dark)' }}
      >
        <div className="container">
            <img
                src={officialLogo}
                alt="AgroService Logo"
                className="navbar-brand logo animate__animated animate__pulse"
                style={{
                  width: '50px',
                  maxHeight: '75px',
                  objectFit: 'cover',
                  display: 'block',
                  borderRadius: '16px 16px 16px 16px'
                }}
              />
          <a
            className="navbar-brand logo animate__animated animate__pulse"
            href="#home"
            style={{
              fontSize: 'clamp(1rem, 4vw, 1.5rem)', // Responsive size for "AgroService"
              fontWeight: 'bold',
              color: '#fff',
              textDecoration: 'none'
            }}
          >
          Karshika Sevena Kendram
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#future">Future Projects</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  </>
);

export default Header;