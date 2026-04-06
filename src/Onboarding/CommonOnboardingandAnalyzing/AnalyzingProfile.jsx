import React, { useState, useEffect } from 'react';
import { Check, Loader2, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './AnalyzingProfile.css';

export default function AnalyzingProfile() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState([
    { id: 1, text: 'Matching degree to job categories', state: 'pending' },
    { id: 2, text: 'Finding skill gaps for your interests', state: 'pending' },
    { id: 3, text: 'Building your personalized roadmap', state: 'pending' }
  ]);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          clearInterval(timer);
          setTimeout(() => navigate('/'), 1500); // Redirect to dashboard after 1.5s
          return 100;
        }
        const diff = Math.random() * 15;
        return Math.min(oldProgress + diff, 100);
      });
    }, 400);

    return () => clearInterval(timer);
  }, [navigate]);

  useEffect(() => {
    const updatedStatus = status.map((item, index) => {
      if (progress >= (index + 1) * 33) {
        return { ...item, state: 'completed' };
      } else if (progress >= index * 33) {
        return { ...item, state: 'loading' };
      }
      return item;
    });
    setStatus(updatedStatus);
  }, [progress]);

  return (
    <div className="analyzing-container">
      <div className="analyzing-content">
        <div className="check-icon-wrapper">
          <div className="check-icon-bg">
            <Check size={48} color="white" strokeWidth={3} />
          </div>
        </div>

        <div className="analyzing-header">
          <h1>Analyzing Your Profile</h1>
          <p>Building your personalized roadmap...</p>
        </div>

        <div className="analyzing-progress-section">
          <div className="analyzing-progress-bar">
            <div className="analyzing-progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="progress-percentage">{Math.round(progress)}%</span>
        </div>

        <div className="status-items-list">
          {status.map((item) => (
            <div key={item.id} className={`status-item ${item.state}`}>
              <div className="status-icon">
                {item.state === 'completed' && <Check size={18} className="icon-check" />}
                {item.state === 'loading' && <div className="spinner"></div>}
                {item.state === 'pending' && <Circle size={18} className="icon-pending" />}
              </div>
              <span className="status-text">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
