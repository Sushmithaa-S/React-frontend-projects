import React, { useState } from 'react';
import  { eventList }  from '../../data/eventList';
import './Events.css';

const Events = () => {
  const [view, setView] = useState('upcoming'); 
  const today = new Date().toISOString().split('T')[0]; // Current date in YYYY-MM-DD

  const visibleEvents = eventList.filter(event => event.status !== 'postponed');

  const upcomingEvents = visibleEvents
    .filter(event => event.date >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date)); 

  const completedEvents = visibleEvents
    .filter(event => event.date < today)
    .sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort: Most recent first

  const displayedEvents = view === 'upcoming' ? upcomingEvents : completedEvents;

  return (
    <section className="events-section">
      <h2 className="events-header">EVENTS</h2>

      {/* Toggle Buttons */}
      <div className="events-toggle-container">
        <button 
          className={`toggle-btn ${view === 'upcoming' ? 'active' : ''}`}
          onClick={() => setView('upcoming')}
        >
          upcoming
        </button>
        <button 
          className={`toggle-btn ${view === 'completed' ? 'active' : ''}`}
          onClick={() => setView('completed')}
        >
          completed
        </button>
      </div>

      {/* Dynamic Grid */}
      <div className="events-grid">
        {displayedEvents.map(event => (
          <div key={event.id} className="event-card">
            <div className="event-image-wrapper">
              <img src={event.image} alt={event.title} className="event-img" />
              {/* Conditional Tag Color */}
              <span className={`event-status-tag ${view}`}>
                {view === 'upcoming' ? 'upcoming' : 'completed'}
              </span>
            </div>
            <div className="event-info">
              <p className="event-date">{new Date(event.date).toDateString()}</p>
              <h3 className="event-name">{event.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Events;