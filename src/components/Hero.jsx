import React from 'react';
import paddyImg from '../assets/paddy.jpg';

const Hero = () => (
  <section id="home" aria-labelledby="hero-title" style={{ position: 'relative', width: '100%' }}>
    <img
      src={paddyImg}
      alt="Lush green paddy field"
      style={{
        width: '100%',
        maxHeight: '450px',
        objectFit: 'cover',
        display: 'block',
        borderRadius: '0 0 16px 16px'
      }}
    />
    <div
      className="hero-content"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        textShadow: '0 2px 8px rgba(0,0,0,0.7)',
        borderRadius: '0 0 16px 16px',
        padding: '0 1rem',
        textAlign: 'center'
      }}
    >
      <h1
        id="hero-title"
        style={{
          fontSize: 'clamp(1.25rem, 5vw, 2rem)',
          marginBottom: '1rem',
          textAlign: 'center'
        }}
        className="animate__animated animate__pulse"
      >
        Revolutionizing Agriculture with Technology
      </h1>
      <p
        style={{
          fontSize: 'clamp(0.875rem, 3.5vw, 1.1rem)',
          marginBottom: '2rem',
          textAlign: 'center'
        }}
        className="animate__animated animate__pulse animate__delay-1s"
      >
        Your partner in modern farming for a sustainable and profitable future.
      </p>
      <a href="#services" className="btn">Explore Our Services</a>
    </div>
  </section>
);

export default Hero;