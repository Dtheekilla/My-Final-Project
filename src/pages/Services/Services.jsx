// src/pages/Services/Services.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import { FaTshirt, FaHandsWash, FaSprayCan, FaSuitcase, FaBuilding } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaTshirt />,
      title: 'Dry Cleaning',
      description: 'Expert care for all your delicate and everyday garments, ensuring they return fresh and perfectly cleaned.'
    },
    {
      icon: <FaHandsWash />,
      title: 'Laundry Service',
      description: 'Convenient wash, dry, and fold services for your everyday clothing, handled with care and precision.'
    },
    {
      icon: <FaSprayCan />,
      title: 'Stain Removal',
      description: 'Specialized treatment for tough stains, using advanced techniques to restore your garments without damage.'
    },
    {
      icon: <FaSuitcase />,
      title: 'Ironing & Pressing',
      description: 'Professional ironing and pressing services to give your clothes a crisp, polished, and wrinkle-free finish.'
    },
    {
      icon: <FaBuilding />,
      title: 'Corporate Cleaning Packages',
      description: 'Tailored cleaning solutions for businesses, including uniforms, linens, and office textiles with flexible scheduling.'
    },
  ];

  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container">
          <h1 className="slide-right">Our Services</h1>
          <p className="slide-left">Comprehensive garment care solutions tailored to your needs.</p>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="container">
          <h2>What We Offer</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-tables-preview">
        <div className="container">
          <h2>Transparent Pricing</h2>
          <p className="sub-heading">Find the perfect plan for your dry cleaning and laundry needs.</p>
          {/* Placeholder for pricing tables - will be detailed on the Pricing page */}
          <div className="pricing-preview-cards">
            <div className="pricing-preview-card slide-up">
              <h3>Basic Care</h3>
              <p>Starting from <span>$X.XX</span></p>
              <ul>
                <li>Standard Dry Cleaning</li>
                <li>Basic Laundry</li>
                <li>2-Day Turnaround</li>
              </ul>
            </div>
            <div className="pricing-preview-card slide-up featured">
              <h3>Premium Care</h3>
              <p>Starting from <span>$Y.YY</span></p>
              <ul>
                <li>Deluxe Dry Cleaning</li>
                <li>Hand Wash Options</li>
                <li>Next-Day Turnaround</li>
              </ul>
            </div>
            <div className="pricing-preview-card slide-up">
              <h3>Corporate Solutions</h3>
              <p>Custom Quotes</p>
              <ul>
                <li>Bulk Discounts</li>
                <li>Dedicated Account Manager</li>
                <li>Flexible Scheduling</li>
              </ul>
            </div>
          </div>
          <div className="text-center">
            <Link to="/pricing">
              <Button variant="primary">View Detailed Pricing</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
