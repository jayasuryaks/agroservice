
import React from 'react';
import aboutImg from '../assets/ABOUT.jpg';

const About = () => (
  <section id="about" className="section">
    <div className="container">
      <h2 className="section-title">About Us</h2>
      <div className="about-grid">
        <div className="about-text">
            <p>
              We are a passionate team dedicated to providing the highest quality agricultural products and services. With years of experience and a commitment to innovation, we help farmers and gardeners achieve their goals sustainably. 
            </p>
            <p>
              Our mission is to support the growth of healthy crops and communities through reliable solutions and expert advice. From bio-fertilizers to advanced irrigation equipment and plant-disease diagnostics, we are your trusted partner in modern farming.
            </p>
        </div>
        <div className="about-image-container">
            <img src={aboutImg} alt="About us" className="about-image" />
        </div>
      </div>
    </div>
  </section>
);

export default About;
