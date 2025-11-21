// src/pages/Home/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import images from '../../assets/images';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section" style={{ backgroundImage: `url(${images.heroImage})` }}>
        <div className="hero-content fade-in slide-up">
          <h1>Premium Dry Cleaning & Laundry Services You Can Trust.</h1>
          <p>Experience the difference with our eco-friendly processes and exceptional garment care.</p>
          <div className="hero-ctas">
            <Link to="/contact">
              <Button variant="primary">Book Now</Button>
            </Link>
            <Link to="/services">
              <Button variant="secondary">View Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose Us?</h2>
          <div className="reasons-grid">
            <div className="reason-item slide-up">
              <h3>Quality</h3>
              <p>We use state-of-the-art equipment and premium solvents to ensure your clothes are returned in pristine condition.</p>
            </div>
            <div className="reason-item slide-up">
              <h3>Speed</h3>
              <p>Fast turnaround times without compromising on the quality of our service. Get your clothes back when you need them.</p>
            </div>
            <div className="reason-item slide-up">
              <h3>Professionalism</h3>
              <p>Our experienced team handles every garment with the utmost care and attention to detail.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Grid (Placeholder for now) */}
      <section className="featured-services">
        <div className="container">
          <h2>Our Featured Services</h2>
          <div className="services-grid">
            <div className="service-item slide-up">
              <img src={images.serviceDryCleaning} alt="Dry Cleaning" />
              <h3>Dry Cleaning</h3>
              <p>Expert care for all your delicate and everyday garments.</p>
            </div>
            <div className="service-item slide-up">
              <img src={images.serviceLaundry} alt="Laundry Service" />
              <h3>Laundry Service</h3>
              <p>Wash, dry, and fold services for your convenience.</p>
            </div>
            <div className="service-item slide-up">
              <img src={images.serviceIroning} alt="Ironing/Pressing" />
              <h3>Ironing & Pressing</h3>
              <p>Crisp, wrinkle-free clothes every time.</p>
            </div>
          </div>
          <div className="text-center">
            <Link to="/services">
              <Button variant="primary">View All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel (Placeholder for now) */}
      <section className="testimonials-section">
        <div className="container">
          <h2>What Our Customers Say</h2>
          {/* TestimonialCarousel component will go here */}
          <div className="testimonial-placeholder slide-up">
            <p>"DryCleanPro always delivers! My clothes come back perfect every time."</p>
            <h4>- Jane Doe</h4>
          </div>
          <div className="testimonial-placeholder slide-up">
            <p>"Reliable, fast, and friendly service. Highly recommend!"</p>
            <h4>- John Smith</h4>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
