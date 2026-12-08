import React from 'react';
import Navbar from './Navbar/Navbar';
import Hero from './Hero/Hero';
import Snapshot from './Snapshot/Snapshot';
import Founders from './Founders/Founders';
import LatestNews from './LatestNews/LatestNews';
import Events from './EventList/Events';
import MediaCenter from './MediaCenter/MediaCenter';
import Subscribe from './Subscribe/Subscribe';
import ContactSection from './ContactSection/ContactSection';

const Newsroom = () => {
  return (
    <div className="newsroom-container">
      <Navbar />
      <Hero />
      <Snapshot />
      <Founders />
      <LatestNews />
      <Events/>
      <MediaCenter />
      <Subscribe />
      <ContactSection/>
    </div>
  );
};

export default Newsroom;