import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './OnboardingStep4.css';

export default function OnboardingStep4() {
  const navigate = useNavigate();
  
  const [selectedLanguages, setSelectedLanguages] = useState(['English', 'Hindi']);
  const [selectedSkills, setSelectedSkills] = useState(['Figma', 'MS Excel']);
  const [certifications, setCertifications] = useState('');
  const [expectedCTC, setExpectedCTC] = useState('Open to Discussion');
  const [interviewsGiven, setInterviewsGiven] = useState('None');

  const languages = ['English', 'Hindi', 'Marathi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Gujarati'];
  const toolsAndSkills = [
    'Figma', 'MS Excel', 'Python', 'Java', 'SQL', 'Photoshop', 'Canva', 
    'Power BI', 'After Effects', 'None Yet', 'None Yet', 'None Yet'
  ];

  const salaryOptions = [
    'Under ₹3 LPA', '₹3-5 LPA', '₹5-8 LPA', '₹8-12 LPA', '₹12+ LPA', 'Open to Discussion'
  ];

  const interviewOptions = ['None', '1-5', '5+'];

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

        <div className="status-tag graduated">
          <span className="dot"></span>
          Recently graduated
        </div>

        <div className="onboarding-title-section">
          <h1>Skills & Experience</h1>
          <p>What have you worked with?</p>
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

          {/* Tools & Skills */}
          <div className="skill-section">
            <div className="section-header">
              <label>Skills (select all that apply)</label>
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

          {/* Expected CTC */}
          <div className="skill-section">
            <label>Expected CTC</label>
            <div className="salary-grid">
              {salaryOptions.map(option => (
                <div 
                  key={option} 
                  className={`salary-card ${expectedCTC === option ? 'selected' : ''}`}
                  onClick={() => setExpectedCTC(option)}
                >
                  <div className={`radio-circle ${expectedCTC === option ? 'checked' : ''}`}></div>
                  <span>{option}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Smart Field - Interviews */}
          <div className="skill-section confidence-level-section">
            <div className="smart-field-label">
              <Star size={16} fill="var(--color-primary)" className="star-icon" />
              <span>Smart field - How many interviews have you given so far?</span>
            </div>
            <div className="radio-group-horizontal">
              {interviewOptions.map(opt => (
                <div 
                  key={opt} 
                  className={`radio-card ${interviewsGiven === opt ? 'selected' : ''}`}
                  onClick={() => setInterviewsGiven(opt)}
                >
                  <div className={`radio-circle ${interviewsGiven === opt ? 'checked' : ''}`}></div>
                  <span>{opt}</span>
                </div>
              ))}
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
