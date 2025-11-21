// src/pages/Pricing/Pricing.jsx
import React from 'react';
import PricingCard from '../../components/PricingCard/PricingCard';
import './Pricing.css';

const Pricing = () => {
  const pricingPlans = [
    {
      title: 'Basic Care',
      price: '29.99',
      features: [
        'Standard Dry Cleaning',
        'Basic Laundry Service',
        '3-Day Turnaround',
        'Email Support'
      ],
      isFeatured: false
    },
    {
      title: 'Standard Care',
      price: '49.99',
      features: [
        'Premium Dry Cleaning',
        'Deluxe Laundry Service',
        '2-Day Turnaround',
        'Priority Email Support',
        'Minor Repairs'
      ],
      isFeatured: true
    },
    {
      title: 'Premium Care',
      price: '79.99',
      features: [
        'Exclusive Dry Cleaning',
        'Hand Wash Options',
        'Next-Day Turnaround',
        '24/7 Phone Support',
        'Free Pickup & Delivery'
      ],
      isFeatured: false
    }
  ];

  return (
    <div className="pricing-page">
      <section className="pricing-hero">
        <div className="container">
          <h1 className="slide-right">Our Pricing</h1>
          <p className="slide-left">Simple, transparent pricing for all your dry cleaning needs.</p>
        </div>
      </section>

      <section className="pricing-plans-section">
        <div className="container">
          <h2>Choose Your Plan</h2>
          <div className="pricing-cards-grid">
            {pricingPlans.map((plan, index) => (
              <PricingCard
                key={index}
                title={plan.title}
                price={plan.price}
                features={plan.features}
                isFeatured={plan.isFeatured}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
