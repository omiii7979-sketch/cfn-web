import React from 'react';
import { Bookmark, MapPin, Building } from 'lucide-react';
import '../Home.css';

export default function JobsForYouSection() {
  const jobs = Array(9).fill({
    role: "Social Media Manager",
    company: "Meta",
    location: "Pune, Maharashtra",
    posted: "12 hours ago",
    type: "Full Time"
  });

  return (
    <section className="jobs-for-you-section">
      <div className="section-header flex-between">
        <div>
          <h3 className="section-title">Job for you</h3>
          <p className="section-subtitle">Jobs based on your activity and profile matches!</p>
        </div>
        <button className="view-all-btn">View All</button>
      </div>
      
      <div className="jobs-grid">
        {jobs.map((job, idx) => (
          <div className="job-card" key={idx}>
            <div className="job-card-header">
              <div className="company-logo">M</div>
              <div>
                <h4>{job.role}</h4>
                <p>{job.company}</p>
              </div>
              <button className="bookmark-btn"><Bookmark size={16} /></button>
            </div>
            <div className="job-tags">
               <span className="job-tag"><Building size={12}/> {job.type}</span>
               <span className="job-tag"><MapPin size={12}/> {job.location}</span>
            </div>
            <div className="job-footer">
              <p className="posted-time">{job.posted}</p>
              <button className="apply-btn">Apply Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
