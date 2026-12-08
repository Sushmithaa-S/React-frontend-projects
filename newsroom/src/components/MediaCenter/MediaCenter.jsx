import React, { useState } from 'react';
import './MediaCenter.css';
import { galleryImages } from '../../data/newsData';

const MediaCenter = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const maxIndex = galleryImages.length - 1;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  return (
    <section className="media-center">
      <h2 className="media-title">Media Center</h2>
      <div className="carousel-container">
        <button className="arrow left-arrow" onClick={prevSlide}>&#10094;</button>
        <div className="carousel-window">
          <div 
            className="carousel-track" 
            style={{ transform: `translateX(-${currentIndex * (100 / 6)}%)` }}
          >
            {galleryImages.map((img) => (
              <div key={img.id} className="carousel-item">
                <img src={img.url} alt={img.alt} />
              </div>
            ))}
          </div>
        </div>
        <button className="arrow right-arrow" onClick={nextSlide}>&#10095;</button>
      </div>
    </section>
  );
};

export default MediaCenter;