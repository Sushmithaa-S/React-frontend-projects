import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="brand-name">LUMINA</div>
      <ul className="nav-links">
        <li>OVERVIEW</li>
        <li>ABOUT US</li>
        <li>PRESS RELEASES</li>
        <li>EVENTS</li>
        <li>MEDIA CENTER</li>
      </ul>
    </nav>
  );
};

export default Navbar;