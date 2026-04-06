import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './OnboardingStep2.css';

export default function OnboardingStep2() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    degree: '',
    graduationYear: '',
    cgpa: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isFormValid = formData.degree && formData.graduationYear;

  return (
    <div className="onboarding-container">
      <div className="onboarding-content">
        <div className="onboarding-header">
          <button className="btn-back" onClick={() => navigate(-1)}>
            <ChevronLeft size={20} />
            Back
          </button>
          <ProgressBar currentStep={2} totalSteps={4} />
        </div>

        <div className="status-tag graduated">
          <span className="dot"></span>
          Recently graduated
        </div>

        <div className="onboarding-title-section">
          <h1>Your Education</h1>
          <p>Tell us about your degree.</p>
        </div>

        <form className="onboarding-form" onSubmit={(e) => { e.preventDefault(); navigate('/onboarding/graduated/step-3'); }}>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Degree / stream</label>
              <input 
                type="text" 
                name="degree"
                placeholder="B.com - Commerce" 
                value={formData.degree}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-group">
              <label>Graduation Year</label>
              <input 
                type="text" 
                name="graduationYear"
                placeholder="2020" 
                value={formData.graduationYear}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-group full-width">
              <label>CGPA / percentage (optional)</label>
              <input 
                type="text" 
                name="cgpa"
                placeholder="e.g. 7.8 CGPA or 72%" 
                value={formData.cgpa}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="onboarding-footer flex-end">
            <button 
              type="submit"
              className={`btn-next ${isFormValid ? 'active' : ''}`}
              disabled={!isFormValid}
            >
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
