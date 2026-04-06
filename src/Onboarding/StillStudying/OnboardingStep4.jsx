import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './OnboardingStep4.css';

export default function OnboardingStep4() {
  const navigate = useNavigate();

  const [selectedLanguages, setSelectedLanguages] = useState(['English', 'Hindi']);
  const [selectedSkills, setSelectedSkills] = useState(['Figma', 'MS Excel']);
  const [skillLevel, setSkillLevel] = useState('Beginner');
  const [confidence, setConfidence] = useState('Low');

  const languages = ['English', 'Hindi', 'Marathi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Gujarati'];
  const toolsAndSkills = [
    'Figma', 'MS Excel', 'Python', 'Java', 'SQL', 'Photoshop', 'Canva',
    'Power BI', 'After Effects', 'None Yet', 'None Yet', 'None Yet'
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

        <div className="status-tag">
          <span className="dot"></span>
          Still Studying
        </div>

        <div className="onboarding-title-section">
          <h1>Skills & Tools</h1>
          <p>Pick what you know. Be honest!</p>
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
              <label>Tools & Skills (select all you know)</label>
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

          {/* Skill Level */}
          <div className="skill-section">
            <label>Skill level</label>
            <div className="radio-group-horizontal">
              {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                <div
                  key={level}
                  className={`radio-card ${skillLevel === level ? 'selected' : ''}`}
                  onClick={() => setSkillLevel(level)}
                >
                  <div className={`radio-circle ${skillLevel === level ? 'checked' : ''}`}></div>
                  <span>{level}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Confidence Level */}
          <div className="skill-section confidence-level-section">
            <div className="smart-field-label">
              <Star size={16} fill="var(--color-primary)" className="star-icon" />
              <span>Smart field - Your confidence level right now?</span>
            </div>
            <div className="confidence-grid">
              {[
                { label: 'Low', emoji: '🙁' },
                { label: 'Medium', emoji: '😐' },
                { label: 'High', emoji: '🙂' }
              ].map(item => (
                <div
                  key={item.label}
                  className={`confidence-card ${confidence === item.label ? 'selected' : ''}`}
                  onClick={() => setConfidence(item.label)}
                >
                  <span className="emoji">{item.emoji}</span>
                  <span>{item.label}</span>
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
