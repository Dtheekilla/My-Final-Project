// src/components/PricingCard/PricingCard.jsx
import React from 'react';
import Button from '../Button/Button';
import './PricingCard.css';

const PricingCard = ({ title, price, features, isFeatured }) => {
  return (
    <div className={`pricing-card ${isFeatured ? 'featured' : ''}`}>
      <h3>{title}</h3>
      <div className="price">
        <span>${price}</span> / month
      </div>
      <ul>
        {features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
      <Button variant="primary">Choose Plan</Button>
    </div>
  );
};

export default PricingCard;
