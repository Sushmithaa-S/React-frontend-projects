import React from 'react';
import './Snapshot.css';
import snapshotImage from '../../assets/org-img.jpg';

const Snapshot = () => {
  return (
    <section className="snapshot-section">
      <div className="snapshot-grid">
        <div className="snapshot-text">
          <h2>About the Organisation</h2>
          <p>
            As a diversified global leader in industrial infrastructure and sustainable technology, Lumina Corporation operates across 24 countries, delivering cutting-edge solutions that empower the modern enterprise. Our multi-billion dollar market presence is fueled by a relentless commitment to research and development, with 15% of annual revenue reinvested into our proprietary AI and cloud-security ecosystems. Through strategic acquisitions and technological leadership, Lumina is not just responding to the market of today—we are building the infrastructure of 2026 and beyond.
          </p>
          <button className="learn-more-outline">LEARN MORE</button>
        </div>
        <div className="snapshot-image-container">
          <img src={snapshotImage} alt="Students" className="snapshot-img" />
        </div>
      </div>
    </section>
  );
};

export default Snapshot;