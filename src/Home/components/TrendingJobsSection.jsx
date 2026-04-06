import React from 'react';
import { TrendingUp, Briefcase } from 'lucide-react';
import '../Home.css';

export default function TrendingJobsSection() {
  const jobs = [
    { title: "Project Manager", company: "Alphabet", tag: "Tech" },
    { title: "Software Eng", company: "Microsoft", tag: "Tech" },
    { title: "UX Designer", company: "Figma", tag: "Design" },
    { title: "Data Scientist", company: "OpenAI", tag: "Data" },
    { title: "Product Owner", company: "Spotify", tag: "Product" },
    { title: "Marketing Lead", company: "Nike", tag: "Marketing" },
  ];

  return (
    <section className="trending-jobs-section">
      <div className="section-header center">
        <h3 className="section-title">Trending Job Titles</h3>
        <p className="section-subtitle">Based on real demand analytics</p>
      </div>
      <div className="trending-content">
        <div className="trending-illustration">
          <div className="illustration-placeholder">👨‍💼</div>
        </div>
        <div className="trending-grid">
          {jobs.map((job, idx) => (
            <div className="trending-card" key={idx}>
              <div className="job-info-mini">
                <Briefcase size={16} />
                <div>
                  <h5>{job.title}</h5>
                  <p>{job.company}</p>
                </div>
              </div>
              <span className="trend-tag"><TrendingUp size={12}/> Trending</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
