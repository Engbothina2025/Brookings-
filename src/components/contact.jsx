import React from 'react';
import './contact.css'
const Contact = () => {
    return (
      <section className="contact-section" id='cont'> 
        <h2>Contact Us</h2>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>
    );
  };
  
  export default Contact;