// src/pages/Contact/Contact.jsx
import React, { useState } from 'react';
import Button from '../../components/Button/Button';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here (e.g., send to an API)
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' }); // Clear form
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <h1 className="slide-right">Contact Us</h1>
          <p className="slide-left">We'd love to hear from you! Reach out for inquiries or support.</p>
        </div>
      </section>

      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-container slide-left">
              <h2>Send Us a Message</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone (Optional)</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <Button type="submit" variant="primary">Send Message</Button>
              </form>
            </div>

            <div className="contact-details-container slide-right">
              <h2>Our Details</h2>
              <div className="detail-item">
                <FaMapMarkerAlt className="detail-icon" />
                <p>123 Clean Street, Laundry City, LC 12345</p>
              </div>
              <div className="detail-item">
                <FaPhone className="detail-icon" />
                <p>+1 (555) 123-4567</p>
              </div>
              <div className="detail-item">
                <FaEnvelope className="detail-icon" />
                <p>info@drycleanpro.com</p>
              </div>
              <div className="detail-item">
                <FaWhatsapp className="detail-icon" />
                <p><a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer">+1 (555) 123-4567</a></p>
              </div>

              <div className="map-placeholder">
                <h3>Find Us on Map</h3>
                <div className="map-embed-placeholder">
                  {/* Placeholder for Google Maps embed */}
                  <p>[Google Maps Embed Here]</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
