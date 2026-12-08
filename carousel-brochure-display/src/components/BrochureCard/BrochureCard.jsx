import React from 'react';
import './BrochureCard.css';

const BrochureCard = ({ front, back }) => {
  return (
    <div className="brochure-card-container">
      <div className="brochure-card-inner">
        
        <div className="brochure-face brochure-front">
          <img src={front} alt="Brochure Front" />
        </div>
        
        <div className="brochure-face brochure-back">
          <img src={back} alt="Brochure Back" />
        </div>
      </div>
    </div>
  );
};

export default BrochureCard;