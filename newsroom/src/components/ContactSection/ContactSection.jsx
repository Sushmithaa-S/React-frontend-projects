import React from 'react';
import './ContactSection.css';
import { contacts } from '../../data/newsData';

const ContactSection = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        
        {/* Left Side: Officials */}
        <div className="officials-side">
          <h2 className="contact-title">Media Contacts</h2>
          <div className="contacts-grid">
            {contacts.map((person, index) => (
              <div key={index} className="contact-card">
                <h3>{person.name}</h3>
                <p className="designation">{person.designation}</p>
                <div className="details">
                  <a href={`mailto:${person.email}`}>{person.email}</a>
                  <p>{person.phone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Social Media */}
        <div className="social-side">
          <h2 className="social-title">Follow us</h2>
          <div className="social-icons">
            {/* Direct path to the public folder */}
            <a href="https://facebook.com">
              <img src="/images/facebook-svgrepo-com.svg" alt="Facebook" />
            </a>
            <a href="https://linkedin.com">
              <img src="/images/linkedin-svgrepo-com.svg" alt="LinkedIn" />
            </a>
            <a href="https://instagram.com">
              <img src="/images/instagram-svgrepo-com.svg" alt="Instagram" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;