import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './OnboardingStep3.css';

export default function OnboardingStep3() {
  const navigate = useNavigate();
  
  const [startTime, setStartTime] = useState('Right now');
  const [locations, setLocations] = useState(['Pune', 'Mumbai', 'Remote', 'Open to any']);
  const [locationInput, setLocationInput] = useState('');
  const [expectedCTC, setExpectedCTC] = useState('Open to Discussion');
  const [isConfident, setIsConfident] = useState('Yes Confident');

  const startOptions = ['Right now', 'In 1 month', 'In 3 month'];
  const salaryOptions = [
    'Under ₹3 LPA', '₹3-5 LPA', '₹5-8 LPA', '₹8-12 LPA', '₹12+ LPA', 'Open to Discussion'
  ];
  const readinessOptions = ['Yes Confident', 'Need more preparation'];

  const removeLocation = (loc) => {
    setLocations(locations.filter(l => l !== loc));
  };

  const handleLocationSubmit = (e) => {
    if (e.key === 'Enter' && locationInput.trim()) {
      if (!locations.includes(locationInput.trim())) {
        setLocations([...locations, locationInput.trim()]);
      }
      setLocationInput('');
    }
  };

  return (
    <div className="onboarding-container">
      <div className="onboarding-content">
        <div className="onboarding-header">
          <button className="btn-back" onClick={() => navigate(-1)}>
            <ChevronLeft size={20} />
            Back
          </button>
          <ProgressBar currentStep={3} totalSteps={4} />
        </div>

        <div className="status-tag gap-year">
          <span className="dot"></span>
          Gap year - upskilling
        </div>

        <div className="onboarding-title-section">
          <h1>Your Readiness</h1>
          <p>How ready are you to re-enter the workforce?</p>
        </div>

        <div className="preferences-form">
          {/* When can you start */}
          <div className="preference-section">
            <label>When can you start job?</label>
            <div className="radio-group-horizontal">
              {startOptions.map(opt => (
                <div 
                  key={opt} 
                  className={`radio-card sm ${startTime === opt ? 'selected' : ''}`}
                  onClick={() => setStartTime(opt)}
                >
                  <div className={`radio-circle ${startTime === opt ? 'checked' : ''}`}></div>
                  <span>{opt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Preferred Location */}
          <div className="preference-section">
            <label>Preferred location</label>
            <div className="location-input-wrapper">
              <input 
                type="text" 
                placeholder="Types your city..." 
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                onKeyDown={handleLocationSubmit}
              />
            </div>
            <div className="location-tags">
              {locations.map(loc => (
                <span key={loc} className="location-tag">
                  {loc}
                  <X size={14} onClick={() => removeLocation(loc)} className="remove-icon" />
                </span>
              ))}
            </div>
          </div>

          {/* Expected CTC */}
          <div className="preference-section">
            <label>Expected CTC (optional)</label>
            <div className="radio-group-horizontal flex-wrap">
              {salaryOptions.map(option => (
                <div 
                  key={option} 
                  className={`radio-card sm ${expectedCTC === option ? 'selected' : ''}`}
                  onClick={() => setExpectedCTC(option)}
                >
                  <div className={`radio-circle ${expectedCTC === option ? 'checked' : ''}`}></div>
                  <span>{option}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Smart Field - Readiness */}
          <div className="skill-section confidence-level-section">
            <div className="smart-field-label">
              <Star size={16} fill="var(--color-primary)" className="star-icon" />
              <span>Smart field - Confident-ready to apply?</span>
            </div>
            <div className="radio-group-horizontal flex-scroll">
              {readinessOptions.map(opt => (
                <div 
                  key={opt}
                  className={`radio-card outline ${isConfident === opt ? 'selected' : ''}`}
                  onClick={() => setIsConfident(opt)}
                >
                  <div className={`radio-circle ${isConfident === opt ? 'checked' : ''}`}></div>
                  <span>{opt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="onboarding-footer flex-end">
            <button 
              className="btn-next active"
              onClick={() => navigate('/onboarding/gap-year/step-4')}
            >
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
