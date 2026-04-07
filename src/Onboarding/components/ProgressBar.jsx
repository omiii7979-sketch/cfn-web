import React from 'react';

const ProgressBar = ({ currentStep, totalSteps = 4 }) => {
  return (
    <div className="flex flex-col items-end gap-3 w-full">
      <div className="flex gap-2 w-full max-w-[600px] max-md:max-w-[200px] max-md:gap-1">
        {[...Array(totalSteps)].map((_, index) => (
          <div
            key={index}
            className={`flex-1 h-1.5 rounded-full transition-colors duration-400 ${index < currentStep ? 'bg-[#3b5998]' : 'bg-slate-100'}`}
          ></div>
        ))}
      </div>
      <span className="text-sm text-slate-400 font-medium">Step {currentStep} of {totalSteps}</span>
    </div>
  );
};

export default ProgressBar;
