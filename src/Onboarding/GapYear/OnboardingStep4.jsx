import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './OnboardingStep4.css';

export default function OnboardingStep4() {
  const navigate = useNavigate();
  
  const [selectedLanguages, setSelectedLanguages] = useState(['English', 'Hindi']);
  const [selectedSkills, setSelectedSkills] = useState(['Figma', 'MS Excel']);
  const [learningNow, setLearningNow] = useState('');
  const [learningMethods, setLearningMethods] = useState(['YouTube/ Free Courses', 'Udemy/ Coursera']);

  const languages = ['English', 'Hindi', 'Marathi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Gujarati'];
  const toolsAndSkills = [
    'Figma', 'MS Excel', 'Python', 'Java', 'SQL', 'Photoshop', 'Canva', 
    'Power BI', 'After Effects', 'None Yet', 'None Yet', 'None Yet'
  ];

  const methods = ['YouTube/ Free Courses', 'Udemy/ Coursera', 'Self Taught', 'Boot Camp', 'Institute', 'Other'];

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

        <div className="status-tag gap-year">
          <span className="dot"></span>
          Gap year - upskilling
        </div>

        <div className="onboarding-title-section">
          <h1>Skills & learning</h1>
          <p>What are you working on?</p>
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

          {/* Current skills */}
          <div className="skill-section">
            <div className="section-header">
              <label>Current skills (select what you know)</label>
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

          {/* What are you learning now? */}
          <div className="skill-section">
            <label>What are you learning right now?</label>
            <div className="location-input-wrapper">
              <input 
                type="text" 
                placeholder="e.g. Python, Digital Marketing" 
                value={learningNow}
                onChange={(e) => setLearningNow(e.target.value)}
              />
            </div>
          </div>

          {/* How are you learning? */}
          <div className="skill-section">
            <div className="section-header">
              <label>How are you learning?</label>
              <span className="selection-count">{learningMethods.length} selected</span>
            </div>
            <div className="tags-grid">
              {methods.map(method => (
                <button 
                  key={method}
                  className={`tag-btn ${learningMethods.includes(method) ? 'selected' : ''}`}
                  onClick={() => toggleSelection(method, learningMethods, setLearningMethods)}
                >
                  {method}
                </button>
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
