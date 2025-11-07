import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser } from "react-icons/fa";
import { HashLink } from 'react-router-hash-link';
import AuthModal from './AuthModal'; // استدعاء المودال
import './Header.css';

const Header = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const navigate = useNavigate();


const handleIconClick = () => {
    const storedUser = localStorage.getItem("user");
     const user = storedUser && storedUser !== "undefined" ? JSON.parse(storedUser) : null;
     console.log("User from localStorage:", user);
    
    if (user) {
      navigate("/profile"); // إذا مسجل دخول، نروح لصفحة البروفايل
    } else {
      setShowAuthModal(true); // إذا مش مسجل، نفتح نافذة الدخول
    }
  };


  
  return (
    <>
      <header className="header">
        <div className="logo">
          <img src="/images/favicon.jpg" alt="Salon Logo" />
          <span className="logo-text">Salon Name</span>
        </div>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/booking">Booking</Link></li>
            <li><HashLink smooth to="/#cont" className="no_">Contact Us</HashLink></li>
            <li>
              <button className="link-button" onClick={handleIconClick}>
                <FaUser size={19} />
              </button>
            </li>
          </ul>
        </nav>
      </header>

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </>
  );
};

export default Header;