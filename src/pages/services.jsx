import React, { useState, useEffect, useRef } from 'react';
import  {  useNavigate } from 'react-router-dom';

import './Services.css';

const servicesData = [
  {
    id: 1,
    name: 'Hair Styling',
    image: '/images/hair.jpg',
    description: 'Professional hair styling with modern techniques and tools.'
  },
  {
    id: 2,
    name: 'Facial Treatment',
    image: '/images/facial.jpg',
    description: 'Relaxing and rejuvenating facial treatments for all skin types Relaxing and rejuvenating facial treatments for all skin types '
  },
  {
    id: 3,
    name: 'Nail Art',
    image: '/images/nail.jpg',
    description: 'Trendy and elegant nail art by our skilled technicians.'
  },
  {
    id: 9,
    name: 'Facial Treatment',
    image: '/images/offer2.jpg',
    description: 'Relaxing and rejuvenating facial treatments for all skin types.'
  },
  {
    id: 4,
    name: 'Nail Art',
    image: '/images/nail.jpg',
    description: 'Trendy and elegant nail art by our skilled technicians.'
  },
  {
    id: 5,
    name: 'Hair Styling',
    image: '/images/hair.jpg',
    description: 'Professional hair styling with modern techniques and tools.'
  },
  {
    id: 6,
    name: 'Make Up',
    image: '/images/offer2.jpg',
    description: 'Relaxing and rejuvenating facial treatments for all skin types.'
  },
  {
    id: 7,
    name: 'Hair Styling',
    image: '/images/hair.jpg',
    description: 'Professional hair styling with modern techniques and tools.'
  },
  {
    id: 8,
    name: 'Facial Treatment',
    image: '/images/offer2.jpg',
    description: 'Relaxing and rejuvenating facial treatments for all skin types.'
  },
  // أضافة خدمات زيادة هنا
];
const Services = () => {
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const modalRef = useRef(null);
  const navigate=useNavigate();
  // إغلاق المودال عند الضغط خارج البطاقة
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setSelectedServiceId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
return (
  <div className="services-container">
    <h2>Our Services</h2>
    <div className="services-grid">
      {servicesData.map(service => (
        <div className="service-card" key={service.id}>
          <img src={service.image} alt={service.name} />
          <h3>{service.name}</h3>
          <button onClick={() => setSelectedServiceId(service.id)}>Details </button>

          {selectedServiceId === service.id && (
            <div className="modal-content" ref={modalRef}>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <button
                className="book-btn"
                onClick={() =>
                  navigate(`/booking?service=${encodeURIComponent(service.name)}`)
                }
              >
                Booking Now
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);
};


export default Services;
