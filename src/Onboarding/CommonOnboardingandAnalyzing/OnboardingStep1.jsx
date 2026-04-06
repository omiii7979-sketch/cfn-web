import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, TrendingUp, GraduationCap, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './OnboardingStep1.css';

export default function OnboardingStep1() {
  const [selectedOption, setSelectedOption] = useState(null);
  const navigate = useNavigate();

  const options = [
    {
      id: 'studying',
      icon: <BookOpen className="option-icon text-blue-500" />,
      title: 'Still Studying',
      subtitle: 'Looking for Internship + Skill Building',
      tag: 'Internship',
      tagColor: 'bg-blue-50 text-blue-500',
      borderColor: 'border-blue-200'
    },
    {
      id: 'switch',
      icon: <TrendingUp className="option-icon text-orange-500" />,
      title: 'Working, Want to Switch',
      subtitle: 'Employed but looking for Better Roles',
      tag: 'Switch',
      tagColor: 'bg-orange-50 text-orange-500',
      borderColor: 'border-orange-200'
    },
    {
      id: 'graduated',
      icon: <GraduationCap className="option-icon text-green-500" />,
      title: 'Recently Graduated',
      subtitle: 'Hunting for my First Full-Time Job',
      tag: 'First Job',
      tagColor: 'bg-green-50 text-green-500',
      borderColor: 'border-green-200'
    },
    {
      id: 'upskilling',
      icon: <RefreshCw className="option-icon text-purple-500" />,
      title: 'Gap Year/ Upskilling',
      subtitle: 'Building skills, Restarting Career',
      tag: 'Restart',
      tagColor: 'bg-purple-50 text-purple-500',
      borderColor: 'border-purple-200'
    }
  ];

  return (
    <div className="onboarding-container">
      <div className="onboarding-content">
        <div className="onboarding-header">
          <button className="btn-back" onClick={() => navigate(-1)}>
            <ChevronLeft size={20} />
            Back
          </button>
          <ProgressBar currentStep={1} totalSteps={4} />
        </div>

        <div className="onboarding-title-section">
          <h1>Where are you right now?</h1>
          <p>Your answer shapes your entire experience on Call for Naukri.</p>
        </div>

        <div className="options-grid">
          {options.map((option) => (
            <div
              key={option.id}
              className={`option-card ${selectedOption === option.id ? 'selected' : ''}`}
              onClick={() => setSelectedOption(option.id)}
            >
              <div className="option-card-left">
                <div className={`icon-wrapper ${option.tagColor.split(' ')[0]}`}>
                  {option.icon}
                </div>
                <div className="option-text">
                  <h3>{option.title}</h3>
                  <p>{option.subtitle}</p>
                </div>
              </div>
              <span className={`option-tag ${option.tagColor}`}>
                {option.tag}
              </span>
            </div>
          ))}
        </div>

        <div className="onboarding-footer">
          <button
            className="btn-skip"
            onClick={() => {
              if (selectedOption === 'graduated') navigate('/onboarding/graduated/step-2');
              else if (selectedOption === 'switch') navigate('/onboarding/working/step-2');
              else if (selectedOption === 'upskilling') navigate('/onboarding/gap-year/step-2');
              else navigate('/onboarding/studying/step-2');
            }}
          >
            Skip for now
          </button>
          <button
            className={`btn-next ${selectedOption ? 'active' : ''}`}
            disabled={!selectedOption}
            onClick={() => {
              if (selectedOption === 'graduated') navigate('/onboarding/graduated/step-2');
              else if (selectedOption === 'switch') navigate('/onboarding/working/step-2');
              else if (selectedOption === 'upskilling') navigate('/onboarding/gap-year/step-2');
              else navigate('/onboarding/studying/step-2');
            }}
          >
            Next
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
