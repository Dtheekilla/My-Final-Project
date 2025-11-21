// src/pages/About/About.jsx
import React from 'react';
import images from '../../assets/images';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1 className="slide-right">About Us</h1>
          <p className="slide-left">Discover the story behind DryCleanPro and our commitment to excellence.</p>
        </div>
      </section>

      <section className="about-content">
        <div className="container">
          <div className="content-wrapper">
            <div className="text-content slide-left">
              <h2>Our Story</h2>
              <p>DryCleanPro was founded with a simple mission: to provide unparalleled dry cleaning and laundry services with a focus on quality, sustainability, and customer satisfaction. We are a proud Black-owned business, deeply rooted in our community, and dedicated to offering professional garment care that you can trust.</p>
              <p>With years of experience in the industry, our team of experts handles every item with meticulous attention to detail, using eco-friendly processes and state-of-the-art technology. We believe in treating your clothes as if they were our own, ensuring they return to you fresh, clean, and perfectly pressed.</p>
            </div>
            <div className="image-content slide-right">
              <img src={images.aboutImage} alt="Friendly staff at DryCleanPro" />
            </div>
          </div>

          <div className="vision-mission-values">
            <div className="value-item slide-up">
              <h3>Our Vision</h3>
              <p>To be the leading dry cleaning and laundry service provider, recognized for our exceptional quality, innovative solutions, and unwavering commitment to customer delight.</p>
            </div>
            <div className="value-item slide-up">
              <h3>Our Mission</h3>
              <p>To deliver superior garment care through sustainable practices, advanced technology, and a highly skilled team, ensuring every customer experiences convenience, reliability, and pristine results.</p>
            </div>
            <div className="value-item slide-up">
              <h3>Core Values</h3>
              <ul>
                <li><strong>Excellence:</strong> Striving for the highest standards in every service.</li>
                <li><strong>Integrity:</strong> Operating with honesty, transparency, and respect.</li>
                <li><strong>Sustainability:</strong> Committed to eco-friendly practices for a healthier planet.</li>
                <li><strong>Community:</strong> Supporting and uplifting the communities we serve.</li>
                <li><strong>Customer Focus:</strong> Prioritizing the needs and satisfaction of our clients.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
