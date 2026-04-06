import React from 'react';
import { Search, MapPin } from 'lucide-react';
import '../Home.css';

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-bg">
        <h1 className="hero-title">Find Your Next Opportunity - Fast</h1>
        <p className="hero-subtitle">Make your job search simple, effective and efficient</p>
        
        <div className="search-bar-container">
          <div className="search-input-group">
            <Search className="search-icon" size={20} />
            <input type="text" placeholder="Job title, keywords, or company" className="search-input" />
          </div>
          <div className="divider"></div>
          <div className="search-input-group">
            <MapPin className="search-icon" size={20} />
            <input type="text" placeholder="Location" className="search-input" />
          </div>
          <button className="search-btn">Search Jobs</button>
        </div>
        
        <div className="popular-searches">
          <span>Popular Searches:</span>
          <span className="pill">Designer</span>
          <span className="pill">Developer</span>
          <span className="pill">Product Manager</span>
        </div>
      </div>
    </section>
  );
}
