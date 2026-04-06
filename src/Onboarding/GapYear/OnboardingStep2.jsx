import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './OnboardingStep2.css';

export default function OnboardingStep2() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    lastQualification: '',
    lastJobRole: '',
    reasons: ['Upskilling myself', 'Exam Preparation']
  });

  const toggleReason = (reason) => {
    if (formData.reasons.includes(reason)) {
      setFormData(prev => ({ ...prev, reasons: prev.reasons.filter(r => r !== reason) }));
    } else {
      setFormData(prev => ({ ...prev, reasons: [...prev.reasons, reason] }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const gapReasons = [
    'Upskilling myself', 'Exam Preparation', 'Health', 
    'Between Jobs', 'Family Responsibilities', 'Other'
  ];

  const isFormValid = formData.lastQualification && formData.reasons.length > 0;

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

        <div className="status-tag gap-year">
          <span className="dot"></span>
          Gap year - upskilling
        </div>

        <div className="onboarding-title-section">
          <h1>Your Background</h1>
          <p>Help us understand where you are.</p>
        </div>

        <form className="onboarding-form" onSubmit={(e) => { e.preventDefault(); navigate('/onboarding/gap-year/step-3'); }}>
          <div className="form-grid">
            <div className="form-group">
              <label>Last qualification</label>
              <input 
                type="text" 
                name="lastQualification"
                placeholder="12th/ HSC" 
                value={formData.lastQualification}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-group">
              <label>Last Job role (if any - optional)</label>
              <input 
                type="text" 
                name="lastJobRole"
                placeholder="e.g. Junior Analyst, Associate" 
                value={formData.lastJobRole}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full-width">
              <div className="section-header">
                <label>Reasons for gap</label>
                <span className="selection-count">{formData.reasons.length} selected</span>
              </div>
              <div className="tags-grid">
                {gapReasons.map(reason => (
                  <button 
                    key={reason}
                    type="button"
                    className={`tag-btn ${formData.reasons.includes(reason) ? 'selected' : ''}`}
                    onClick={() => toggleReason(reason)}
                  >
                    {reason}
                  </button>
                ))}
              </div>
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
