import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './OnboardingStep3.css';

export default function OnboardingStep3() {
  const navigate = useNavigate();

  const [selectedInterests, setSelectedInterests] = useState(['Data & Analytics', 'UI/ UX Design']);
  const [selectedTypes, setSelectedTypes] = useState(['Part Time', 'Full Time']);
  const [locations, setLocations] = useState(['Pune', 'Mumbai', 'Remote', 'Open to any']);
  const [locationInput, setLocationInput] = useState('');

  const interestAreas = [
    'Data & Analytics', 'UI/ UX Design', 'Marketing', 'Finance', 'HR',
    'Content', 'Operations', 'Sales', 'Product', 'Engineering'
  ];

  const internshipTypes = ['Part Time', 'Full Time', 'Remote'];

  const toggleSelection = (item, list, setList) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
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

        <div className="status-tag">
          <span className="dot"></span>
          Still Studying
        </div>

        <div className="onboarding-title-section">
          <h1>Your Preferences</h1>
          <p>Help us match you to the right internships.</p>
        </div>

        <div className="preferences-form">
          {/* Career Interest Areas */}
          <div className="preference-section">
            <div className="section-header">
              <label>Career interest areas</label>
              <span className="selection-count">{selectedInterests.length} selected</span>
            </div>
            <div className="tags-grid">
              {interestAreas.map(area => (
                <button
                  key={area}
                  className={`tag-btn ${selectedInterests.includes(area) ? 'selected' : ''}`}
                  onClick={() => toggleSelection(area, selectedInterests, setSelectedInterests)}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* Internship Type */}
          <div className="preference-section">
            <div className="section-header">
              <label>Internship Type</label>
              <span className="selection-count">{selectedTypes.length} selected</span>
            </div>
            <div className="tags-grid">
              {internshipTypes.map(type => (
                <button
                  key={type}
                  className={`tag-btn ${selectedTypes.includes(type) ? 'selected' : ''}`}
                  onClick={() => toggleSelection(type, selectedTypes, setSelectedTypes)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Preferred Locations */}
          <div className="preference-section">
            <label>Preferred Locations</label>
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
              onClick={() => navigate('/onboarding/studying/step-4')}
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
