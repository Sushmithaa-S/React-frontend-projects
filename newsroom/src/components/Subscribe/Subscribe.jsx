import React, { useState } from 'react';
import './Subscribe.css'; 

const Subscribe = () => {
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    organization: '',
    agree: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Subscription Data:", formData);
    alert("Thank you for subscribing!");
  };

  return (
    <section className="subscribe-section">
      <div className="subscribe-container">
        <h2 className="subscribe-title">Subscribe to our newsletter</h2>
        
        <form className="subscribe-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email address *</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required 
              value={formData.email} 
              onChange={handleInputChange} 
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">First name *</label>
              <input 
                type="text" 
                id="firstName" 
                name="firstName" 
                required 
                value={formData.firstName} 
                onChange={handleInputChange} 
              />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last name *</label>
              <input 
                type="text" 
                id="lastName" 
                name="lastName" 
                required 
                value={formData.lastName} 
                onChange={handleInputChange} 
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="organization">Organization *</label>
            <input 
              type="text" 
              id="organization" 
              name="organization" 
              required 
              value={formData.organization} 
              onChange={handleInputChange} 
            />
          </div>

          <div className="checkbox-group">
            <input 
              type="checkbox" 
              id="agree" 
              name="agree" 
              required 
              checked={formData.agree} 
              onChange={handleInputChange} 
            />
            <label htmlFor="agree">
              I agree to the terms and conditions 
              <span className="privacy-link"> (https://www.luminacollege.com/privacy)</span>
            </label>
          </div>

          <button type="submit" className="subscribe-btn">Subscribe</button>
        </form>
      </div>
    </section>
  );
};

export default Subscribe;