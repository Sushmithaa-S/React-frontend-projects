import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { newsData } from '../data/newsData';
import './Newsroom.css';

const Article = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the article by ID
  const article = newsData.find((item) => item.id === parseInt(id));

  if (!article) {
    return (
      <div className="error-container">
        <h2>Article not found</h2>
        <button onClick={() => navigate('/')}>Return Home</button>
      </div>
    );
  }

  return (
    <div className="newsroom-container article-page">
      {/* Navbar for Article Page */}
      <nav className="navbar">
        <div className="brand-name" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          LUMINA COLLEGE
        </div>
        <button className="view-all-btn" onClick={() => navigate('/')}>BACK TO NEWS</button>
      </nav>

      <article className="article-wrapper">
        <header className="article-header">
          <p className="news-date">{article.date}</p>
          <h1 className="article-main-title">{article.title}</h1>
        </header>

        {/* --- THE IMAGE SECTION --- */}
        {article.image && (
          <div className="article-image-container">
            <img 
              src={article.image} 
              alt={article.title} 
              className="full-article-img" 
            />
          </div>
        )}

        <div className="article-body">
          <p>{article.content}</p>
          {/* You can add more paragraphs or dummy text here */}
          <p>
            This announcement marks a significant milestone for our organization as we 
            continue to grow and support our community in 2026. Stay tuned for further 
            updates and detailed schedules.
          </p>
        </div>
      </article>
    </div>
  );
};

export default Article;