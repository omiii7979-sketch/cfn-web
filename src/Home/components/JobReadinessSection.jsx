import React from 'react';
import { FileText, Video, Info } from 'lucide-react';
import '../Home.css';

export default function JobReadinessSection({ onViewDetails }) {
  return (
    <section className="job-readiness-section">
      <div className="score-card">
        <div className="score-circle">
          <div className="score-inner">
            <h2 className="score-value">70%</h2>
            <p className="score-label">Overall</p>
          </div>
        </div>
        
        <div className="score-details">
          <h3 className="score-title">Job Readiness Score</h3>
          <p className="score-desc">You're on track! Improve key skills to become job-ready faster.</p>
          
          <div className="action-cards">
            <div className="action-card">
              <FileText className="action-icon" size={24} />
              <h4>Resume</h4>
              <p>Tailor your resume for better ATS</p>
            </div>
            <div className="action-card">
              <Video className="action-icon" size={24} />
              <h4>Mock VIP</h4>
              <p>Practice interviews with AI</p>
            </div>
            <div className="action-card">
              <Info className="action-icon" size={24} />
              <h4>Feedback</h4>
              <p>Get personalized feedback</p>
            </div>
          </div>
          <button className="view-details-btn" onClick={onViewDetails}>View full details</button>
        </div>
      </div>
    </section>
  );
}
