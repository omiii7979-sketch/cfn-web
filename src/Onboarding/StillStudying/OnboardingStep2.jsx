import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';
import './OnboardingStep2.css';

export default function OnboardingStep2() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    degree: '',
    college: '',
    branch: '',
    passingYear: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isFormValid = formData.degree && formData.college && formData.branch && formData.passingYear;

  return (
    <div className="onboarding-container">
      {/* Optional: Add Application Header here if needed, but keeping it focused on the content */}
      <div className="onboarding-content">
        <div className="onboarding-header">
          <button className="btn-back" onClick={() => navigate(-1)}>
            <ChevronLeft size={20} />
            Back
          </button>
          <ProgressBar currentStep={2} totalSteps={4} />
        </div>

        <div className="status-tag">
          <span className="dot"></span>
          Still Studying
        </div>

        <div className="onboarding-title-section">
          <h1>About your studies</h1>
          <p>Tell us your academic background.</p>
        </div>

        <form className="onboarding-form" onSubmit={(e) => { e.preventDefault(); navigate('/onboarding/studying/step-3'); }}>
          <div className="form-grid">
            <div className="form-group">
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
              <label>College / university name</label>
              <input
                type="text"
                name="college"
                placeholder="e.g. Savitribai Phule Pune University"
                value={formData.college}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Branch / specialisation</label>
              <input
                type="text"
                name="branch"
                placeholder="Finance"
                value={formData.branch}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Expected passing year</label>
              <input
                type="text"
                name="passingYear"
                placeholder="2025"
                value={formData.passingYear}
                onChange={handleChange}
                required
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
