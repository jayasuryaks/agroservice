import React from 'react';
import { Link } from 'react-router-dom';


const services = [
  
  {
    title: 'Crop Advisory',
    description: 'Expert guidance on crop selection, pest control, and modern farming techniques.',
    icon: '🌱',
    link: '/#contact',
  },
  {
    title: 'Equipment Rental',
    description: 'Access to modern agricultural machinery without the high cost of ownership.',
    icon: '🚜',
    link: '/#contact',
  },
  {
    title: 'Agricultural Plants',
    description: 'We supply a range of agricultural plants, including fruit trees, cash crops, and other essential saplings.',
    icon: '🌳',
    link: '/#contact',
  },
  {
    title: 'Vegetable Seeds',
    description: 'A wide variety of quality, open-pollinated vegetable seeds for your garden or farm.',
    icon: '🥕',
    link: '/#contact',
  },
  {
    title: 'Organic Fertilizers',
    description: 'High-quality, sustainable organic fertilizers and soil conditioners.',
    icon: '🌿',
    link: '/#contact',
  },
  {
    title: 'Grow Bag Kits',
    description: 'Get started easily with our complete kits, including a grow bag, a healthy plant, premium soil, and bio-fertilizer.',
    icon: '🪴',
    link: '/#contact',
  },
  {
    title: 'Vegetable Seedlings',
    description: 'Healthy, ready-to-plant vegetable seedlings to give you a head start on the growing season.',
    icon: '🌱',
    link: '/#contact',
  },
  {
    title: 'Drip Irrigation',
    description: "Efficient water management solutions tailored to your farm's specific needs.",
    icon: '💧',
    link: '/#contact',
  },
  {
    title: 'Seed Collection',
    description: 'We partner with a network of local farmers to collect and provide high-quality, locally-adapted seeds.',
    icon: '🌾',
    link: '/#contact',
  },
  {
    title: 'Market Linkage',
    description: 'Connecting you with buyers to ensure you get the best price for your produce.',
    icon: '🔗',
    link: '/#contact',
  },
];

function Services() {
  return (
    <section id="services" className="content-section">
      <h2>Our Services</h2>
      <div className="grid organized-services-grid">
        {services.map((service, index) => {
          const CardContent = (
            <>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </>
          );
          return service.link ? (
            <Link to={service.link} key={index} className="card modern-service-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              {CardContent}
            </Link>
          ) : (
            <div key={index} className="card modern-service-card">
              {CardContent}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Services;