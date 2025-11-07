import React, { useState } from 'react';
import { Link } from "react-router-dom";
import Login from '../pages/login';
import Register from '../pages/register';
import './AuthModal.css';

const AuthModal = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>x</button>
        <div className="auth-content">
          {isLogin ? <Login setShowModal={onClose} /> : <Login />}
          <p className="text-center">
            <span> Do you have account  </span>
            <Link to="/register" onClick={onClose}>make account </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;