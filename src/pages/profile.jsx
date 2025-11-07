import React from 'react';
import { useNavigate } from 'react-router-dom';
import './profile.css'; // سنكتب تنسيقه بعد قليل

const Profile = () => {
  const navigate = useNavigate();
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : {};

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("authToken");
    navigate("/");
  };

  return (
    <div className="profile-page">
      <h2> PROFILE</h2>

      <div className="card">
        <h3>🧍 ACCOUNT INFORMATION </h3>
        <p><strong>Your Name:</strong> {user.name || "غير معروف"}</p>
        <p><strong>Your Email:</strong> {user.email || "غير معروف"}</p>
        <p><strong>you are:</strong> {user.role || "مستخدم"}</p>
      </div>

      <div className="card">
        <h3>✏️ UPDATE INFORMATION ACCOUNT</h3>
        <button className="btn">update</button>
      </div>

      <div className="card">
        <h3>🔒 CHANGE PASSWORD   </h3>
        <button className="btn">change</button>
      </div>

      <div className="card">
        <h3>🚪  Are you want to make logout</h3>
        <button className="btn logout" onClick={handleLogout}> logout</button>
      </div>
    </div>
  );
};

export default Profile;