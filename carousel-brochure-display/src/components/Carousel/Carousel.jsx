import React, { useState, useEffect, useRef } from 'react';
import BrochureCard from '../BrochureCard/BrochureCard';
import  brochures  from '../../data/brochures';
import { useNavigate } from "react-router-dom";
import './Carousel.css';

const Carousel = () => {
  const extendedBrochures = [...brochures, ...brochures.slice(0, 3)];
    const navigate = useNavigate();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        handleNext();
      }, 4000);
    }
    return () => clearInterval(timerRef.current);
  }, [isPaused, currentIndex]);

  const handleNext = () => {
    if (currentIndex >= brochures.length) {
      // Instant snap back to start
      setTransitionEnabled(false);
      setCurrentIndex(0);
      
      setTimeout(() => {
        setTransitionEnabled(true);
        setCurrentIndex(1);
      }, 50);
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  return (
    <div 
      className="carousel-viewport"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <button className="close-btn" onClick={() => navigate("/welcome")}>
        ✖
    </button> 
      <div 
        className={`carousel-track ${transitionEnabled ? 'animate-slide' : ''}`}
        style={{ transform: `translateX(-${currentIndex * (100 / getCardsToShow())}%)` }}
      >
        {extendedBrochures.map((item, index) => (
          <div className="carousel-item" key={`${item.id}-${index}`}>
            <BrochureCard front={item.front} back={item.back} />
          </div>
        ))}
      </div>
    </div>
  );
};

// Simple width-based logic for responsive card count
function getCardsToShow() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth < 640) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

export default Carousel;