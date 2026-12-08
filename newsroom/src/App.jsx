import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Newsroom from './components/Newsroom';
import Article from './components/Article';

// Global styles (resets, shared fonts, etc.)
import './index.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* The path "/" loads your reorganized Newsroom.jsx, 
            which now contains all your separate components 
            (Navbar, Hero, Snapshot, etc.) 
          */}
          <Route path="/" element={<Newsroom />} />

          {/* The path "/article/:id" loads the individual news page.
            The :id allows us to grab the specific article from your newsData.
          */}
          <Route path="/article/:id" element={<Article />} />
          
          {/* Fallback for broken links */}
          <Route path="*" element={
            <div style={{ padding: '100px', textAlign: 'center' }}>
              <h2>404 - Page Not Found</h2>
              <p>The page you are looking for doesn't exist.</p>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;