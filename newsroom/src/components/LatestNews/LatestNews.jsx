import React from 'react';
import { useNavigate } from 'react-router-dom';
import { newsData } from '../../data/newsData';
import './LatestNews.css';

const LatestNews = () => {
  const navigate = useNavigate();

  return (
    <section className="news-section">
      <div className="news-header">
        <h2 className="news-main-title">Latest News</h2>
        <button className="view-all-btn">VIEW ALL RELEASES</button>
      </div>

      <div className="news-grid">
        {newsData.map((item) => (
          <div key={item.id} className="news-card">
            <p className="news-date">{item.date}</p>
            <h3 className="news-heading">{item.title}</h3>
            <button 
              className="news-read-more" 
              onClick={() => navigate(`/article/${item.id}`)}
            >
              READ MORE
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LatestNews;