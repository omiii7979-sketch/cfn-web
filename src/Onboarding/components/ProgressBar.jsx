import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ currentStep, totalSteps = 4 }) => {
  return (
    <div className="progress-container">
      <div className="segments-wrapper">
        {[...Array(totalSteps)].map((_, index) => (
          <div 
            key={index} 
            className={`progress-segment ${index < currentStep ? 'filled' : ''}`}
          ></div>
        ))}
      </div>
      <span className="step-text">Step {currentStep} of {totalSteps}</span>
    </div>
  );
};

export default ProgressBar;
