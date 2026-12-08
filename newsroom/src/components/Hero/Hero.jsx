import React from 'react';
import './Hero.css';
import heroImage from '../../assets/hero-bg.jpg';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-bg" style={{ backgroundImage: `url("${heroImage}")` }}></div>
      <div className="hero-content">
        <h1 className="hero-title">Newsroom</h1>
        <div className="hero-subtitle-box">
          <p className="hero-subtitle">Inside Lumina Corp: Quarterly earnings, strategic global expansions, and the future of sustainable infrastructure.</p>
          <button className="read-more-btn">Explore Stories</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;