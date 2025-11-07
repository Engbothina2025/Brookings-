import React, { use, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import MainSection from './components/MainSection';
import OffersSlider from './components/OffersSlider';
import Services from './pages/services';
import Contact from './components/contact';
import Booking from './pages/booking';
import Register from './pages/register';
import Login from './pages/login';
//import AuthModal from './components/AuthModal';
import Profile from './pages/profile';
function App() {
  const [showModal, setshowModal] = useState(false);
  return (
    <>
    <Router>
      
      <div className="App">
        
        <Header  />
     
        <Routes>
          <Route path="/" element={
            <>
              <MainSection />
              <OffersSlider />
              <Contact />
              
            </>
          } />
          <Route path="/services" element={<Services />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />     
        </Routes>
      </div>
    </Router >
    </>
  );
}



export default App;
