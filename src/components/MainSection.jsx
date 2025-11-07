import React from 'react';
import './MainSection.css';

const MainSection = () => {
  return (
    <section className="main-section">
      <div className="text-container">
      
        <p className="salon-description">
        "Welcome to our beauty salon, where elegance meets excellence. We provide high-end beauty services delivered by skilled professionals, using the latest products and advanced techniques to ensure a luxurious and satisfying experience."        </p>
        <div className="image-container">
        <img src="/images/salon.jpg" alt="صالون تجميل" className="salon-image" />
      </div>
      </div>
      
    </section>
  );
};

export default MainSection;