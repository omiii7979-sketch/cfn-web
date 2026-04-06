import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './OnboardingStep4.css';

export default function OnboardingStep4() {
  const navigate = useNavigate();
  
  const [selectedLanguages, setSelectedLanguages] = useState(['English', 'Hindi']);
  const [selectedSkills, setSelectedSkills] = useState(['Figma', 'MS Excel']);
  const [switchReasons, setSwitchReasons] = useState(['Salary Growth', 'Career Growth']);
  const [certifications, setCertifications] = useState('');
  const [searchStatus, setSearchStatus] = useState('Actively Looking');
  const [joiningStatus, setJoiningStatus] = useState('Immediate');

  const languages = ['English', 'Hindi', 'Marathi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Gujarati'];
  const toolsAndSkills = [
    'Figma', 'MS Excel', 'Python', 'Java', 'SQL', 'Photoshop', 'Canva', 
    'Power BI', 'After Effects', 'None Yet', 'None Yet', 'None Yet'
  ];

  const reasons = [
    'Salary Growth', 'Career Growth', 'Better Role', 'Work-Life Balance', 
    'Toxic Workplace', 'Remote Opportunity', 'Other'
  ];

  const toggleSelection = (item, list, setList) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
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
          <ProgressBar currentStep={4} totalSteps={4} />
        </div>

        <div className="status-tag switch">
          <span className="dot"></span>
          Working · want to switch
        </div>

        <div className="onboarding-title-section">
          <h1>Skills & switch reason</h1>
          <p>What does your dream switch look like?</p>
        </div>

        <div className="skills-form">
          {/* Languages Known */}
          <div className="skill-section">
            <div className="section-header">
              <label>Languages Known</label>
              <span className="selection-count">{selectedLanguages.length} selected</span>
            </div>
            <div className="tags-grid">
              {languages.map(lang => (
                <button 
                  key={lang}
                  className={`tag-btn ${selectedLanguages.includes(lang) ? 'selected' : ''}`}
                  onClick={() => toggleSelection(lang, selectedLanguages, setSelectedLanguages)}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Your skills and tools */}
          <div className="skill-section">
            <div className="section-header">
              <label>Your skills and tools</label>
              <span className="selection-count">{selectedSkills.length} selected</span>
            </div>
            <div className="tags-grid">
              {toolsAndSkills.map((tool, idx) => (
                <button 
                  key={`${tool}-${idx}`}
                  className={`tag-btn ${selectedSkills.includes(tool) ? 'selected' : ''}`}
                  onClick={() => tool !== 'None Yet' && toggleSelection(tool, selectedSkills, setSelectedSkills)}
                >
                  {tool}
                </button>
              ))}
            </div>
          </div>

          {/* Why do you want to switch? */}
          <div className="skill-section">
            <div className="section-header">
              <label>Why do you want to switch?</label>
              <span className="selection-count">{switchReasons.length} selected</span>
            </div>
            <div className="tags-grid">
              {reasons.map(reason => (
                <button 
                  key={reason}
                  className={`tag-btn ${switchReasons.includes(reason) ? 'selected' : ''}`}
                  onClick={() => toggleSelection(reason, switchReasons, setSwitchReasons)}
                >
                  {reason}
                </button>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="skill-section">
            <label>Certifications (if any)</label>
            <div className="location-input-wrapper">
              <input 
                type="text" 
                placeholder="e.g. Google Analyst, AWS Cloud" 
                value={certifications}
                onChange={(e) => setCertifications(e.target.value)}
              />
            </div>
          </div>

          {/* Smart Fields */}
          <div className="smart-fields-group">
            <div className="skill-section confidence-level-section">
              <div className="smart-field-label">
                <Star size={16} fill="var(--color-primary)" className="star-icon" />
                <span>Smart field - Are you actively looking or just exploring?</span>
              </div>
              <div className="radio-group-horizontal flex-scroll">
                {[
                  { label: 'Actively Looking', id: 'active' },
                  { label: 'Just Exploring', id: 'exploring' }
                ].map(item => (
                  <div 
                    key={item.id}
                    className={`radio-card outline ${searchStatus === item.label ? 'selected' : ''}`}
                    onClick={() => setSearchStatus(item.label)}
                  >
                    <div className={`radio-circle ${searchStatus === item.label ? 'checked' : ''}`}></div>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="skill-section confidence-level-section">
              <div className="smart-field-label">
                <Star size={16} fill="var(--color-primary)" className="star-icon" />
                <span>Smart field - Open to urgent joining?</span>
              </div>
              <div className="radio-group-horizontal flex-scroll">
                {[
                  { label: 'Immediate', id: 'immediate' },
                  { label: 'Within 30 Days', id: '30days' },
                  { label: 'On Notice', id: 'notice' }
                ].map(item => (
                  <div 
                    key={item.id}
                    className={`radio-card outline ${joiningStatus === item.label ? 'selected' : ''}`}
                    onClick={() => setJoiningStatus(item.label)}
                  >
                    <div className={`radio-circle ${joiningStatus === item.label ? 'checked' : ''}`}></div>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="onboarding-footer flex-end">
            <button 
              className="btn-primary-build"
              onClick={() => navigate('/onboarding/analyzing')}
            >
              Build My Career Plan
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
