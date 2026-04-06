import React from 'react';
import '../Home.css';

export default function BannerSection() {
  return (
    <section className="banner-section">
      <div className="banner-content">
        <div className="banner-text">
          <h2>Turn every attempt into progress and <br/> successfully crack your interview in just <br/> three tries</h2>
          <button className="banner-btn">Get Started</button>
        </div>
        <div className="banner-graphic">
           <div className="graphic-placeholder">🚀</div>
        </div>
      </div>
    </section>
  );
}
