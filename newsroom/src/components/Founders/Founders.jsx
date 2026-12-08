import React from 'react';
import './Founders.css';
import founder1Img from '../../assets/founder1.png';
import founder2Img from '../../assets/founder2.png';

const Founders = () => {
  return (
    <section className="founders-section">
      <h2 className="section-title">Meet our Founders</h2>
      <div className="founders-container">
        <div className="founder-card">
          <div className="circular-frame">
            <img src={founder1Img} alt="Dr. Evan Hayes" className="founder-img" />
          </div>
          <h3 className="founder-name">Dr. Evan Hayes</h3>
          <p className="founder-title">Co-Founder, Chief Academic Officer</p>
        </div>
        <div className="founder-card">
          <div className="circular-frame">
            <img src={founder2Img} alt="Marcus Chen" className="founder-img" />
          </div>
          <h3 className="founder-name">Marcus Chen</h3>
          <p className="founder-title">Co-Founder, Chancellor</p>
        </div>
      </div>
    </section>
  );
};

export default Founders;