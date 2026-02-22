import React from 'react';
import aboutImg from '../assets/ABOUT.jpg';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form handling logic here
    alert('Message sent!');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-intro">
          <p>Have questions or need a quote? Reach out to us!</p>
          <div className="contact-methods">
            <div className="contact-button" aria-label="Working Hours">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="icon">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              10:00 AM - 5:00 PM
            </div>
            <a href="https://maps.app.goo.gl/MPFGRpqYc4xuQdaB6" target="_blank" rel="noopener noreferrer" className="contact-button" aria-label="Location">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="icon">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
              </svg>
              Our Location
            </a>
            <a href="https://wa.me/9746165449" target="_blank" rel="noopener noreferrer" className="contact-button" aria-label="WhatsApp">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="icon">
                <path d="M12.03.21c-6.57 0-11.9 5.33-11.9 11.9 0 2.1.56 4.09 1.59 5.82L0 24l6.33-1.65c1.68.96 3.6 1.52 5.7 1.52 6.57 0 11.9-5.33 11.9-11.9S18.6.21 12.03.21zM17.37 14.47c-.2-.11-1.22-.6-1.41-.67-.19-.07-.33-.11-.47.11-.14.22-.53.67-.65.81-.12.14-.24.15-.45.05-.21-.1-.88-.32-1.68-1.03-.62-.56-1.02-1.25-1.14-1.46-.12-.21-.01-.33.1-.44.1-.1.22-.26.33-.39.11-.12.15-.21.22-.35.07-.14.03-.26-.02-.37-.05-.11-.47-1.13-.64-1.54-.17-.4-.35-.34-.48-.34-.13 0-.28 0-.42 0-.14 0-.38.05-.57.27-.2.22-.75.74-.75 1.81 0 1.07.77 2.1.88 2.24.11.14 1.5 2.4 3.61 3.31.51.22.92.35 1.24.45.54.16 1.04.14 1.42.08.42-.06 1.22-.5 1.4-1 .17-.48.17-.9.12-1-.05-.1-.19-.15-.4-.26z"/>
              </svg>
              +91 97461 65449
            </a>
            <a href="tel:04802822616" className="contact-button" aria-label="Phone">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="icon">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 6.75Z" />
              </svg>
              04802822616
            </a>
            <a href="mailto:agroserviceirinjalakuda@gmail.com" className="contact-button" aria-label="Email">
              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="icon">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
              agroserviceirinjalakuda@gmail.com
            </a>
          </div>
          <div className="contact-address">
            <h3>Our Address</h3>
            <p>
              Karshika Savana Kendram<br />
              Irinjalakuda Block P.O, Madayikonam<br />
              Mapranam, Thrissur - 680712<br />
              Kerala, India
            </p>
          </div>
        </div>
        <form className="contact-form" name="contact" method="POST" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} required></textarea>
          </div>
          <button type="submit" className="btn">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
