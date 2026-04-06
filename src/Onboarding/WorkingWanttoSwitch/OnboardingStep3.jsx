import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './OnboardingStep3.css';

export default function OnboardingStep3() {
  const navigate = useNavigate();
  
  const [selectedRoles, setSelectedRoles] = useState(['Data & Analytics', 'UI/ UX Design']);
  const [expectedCTC, setExpectedCTC] = useState('Open to Discussion');
  const [noticePeriod, setNoticePeriod] = useState('Immediate');
  const [locations, setLocations] = useState(['Pune', 'Mumbai', 'Remote', 'Open to any']);
  const [locationInput, setLocationInput] = useState('');

  const jobRoles = [
    'Data & Analytics', 'UI/ UX Design', 'Marketing', 'Finance', 'HR', 
    'Content', 'Operations', 'Sales', 'Product', 'Engineering'
  ];

  const salaryOptions = [
    'Under ₹3 LPA', '₹3-5 LPA', '₹5-8 LPA', '₹8-12 LPA', '₹12+ LPA', 'Open to Discussion'
  ];

  const noticeOptions = ['Immediate', '15 days', '30 days', '45 days', '60 days', '90 days'];

  const toggleRole = (role) => {
    if (selectedRoles.includes(role)) {
      setSelectedRoles(selectedRoles.filter(r => r !== role));
    } else {
      setSelectedRoles([...selectedRoles, role]);
    }
  };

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

        <div className="status-tag switch">
          <span className="dot"></span>
          Working · want to switch
        </div>

        <div className="onboarding-title-section">
          <h1>Job Preference</h1>
          <p>What does your dream switch look like?</p>
        </div>

        <div className="preferences-form">
          {/* Preferred Job Roles */}
          <div className="preference-section">
            <div className="section-header">
              <label>Preferred job roles</label>
              <span className="selection-count">{selectedRoles.length} selected</span>
            </div>
            <div className="tags-grid">
              {jobRoles.map(role => (
                <button 
                  key={role}
                  className={`tag-btn ${selectedRoles.includes(role) ? 'selected' : ''}`}
                  onClick={() => toggleRole(role)}
                >
                  {role}
                </button>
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

          {/* Notice Period */}
          <div className="preference-section">
            <label>Notice period</label>
            <div className="radio-group-horizontal flex-wrap">
              {noticeOptions.map(opt => (
                <div 
                  key={opt} 
                  className={`radio-card sm ${noticePeriod === opt ? 'selected' : ''}`}
                  onClick={() => setNoticePeriod(opt)}
                >
                  <div className={`radio-circle ${noticePeriod === opt ? 'checked' : ''}`}></div>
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

          <div className="onboarding-footer flex-end">
            <button 
              className="btn-next active"
              onClick={() => navigate('/onboarding/working/step-4')}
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
