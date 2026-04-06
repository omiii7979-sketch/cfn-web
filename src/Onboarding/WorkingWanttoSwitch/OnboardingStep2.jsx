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
    cgpa: '',
    currentCompany: '',
    currentRole: '',
    experience: 'Less than 1 Year',
    currentCTC: 'Open to Discussion'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const setExperience = (exp) => setFormData(prev => ({ ...prev, experience: exp }));
  const setCTC = (ctc) => setFormData(prev => ({ ...prev, currentCTC: ctc }));

  const experienceOptions = ['Less than 1 Year', '1-2 Years', '2-3 Years', '3-5 Years', '5+ Years'];
  const ctcOptions = ['Under ₹3 LPA', '₹3-5 LPA', '₹5-8 LPA', '₹8-12 LPA', '₹12+ LPA', 'Open to Discussion'];

  const isFormValid = formData.degree && formData.graduationYear && formData.currentCompany && formData.currentRole;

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

        <div className="status-tag switch">
          <span className="dot"></span>
          Working · want to switch
        </div>

        <div className="onboarding-title-section">
          <h1>Your Education</h1>
          <p>Tell us about your degree.</p>
        </div>

        <form className="onboarding-form" onSubmit={(e) => { e.preventDefault(); navigate('/onboarding/working/step-3'); }}>
          <div className="form-grid">
            <div className="form-group full-width-sm">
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

            <div className="form-group full-width-sm">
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

          <div className="onboarding-title-section mt-40">
            <h1>Your Current Role</h1>
            <p>Tell us where you are professionally.</p>
          </div>

          <div className="form-grid">
            <div className="form-group full-width-sm">
              <label>Current Company</label>
              <input 
                type="text" 
                name="currentCompany"
                placeholder="e.g. Infosys, TCS and any company" 
                value={formData.currentCompany}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-group">
              <label>Current job role/ designation</label>
              <input 
                type="text" 
                name="currentRole"
                placeholder="e.g. Junior Analyst, Associate" 
                value={formData.currentRole}
                onChange={handleChange}
                required 
              />
            </div>

            {/* Years of Experience */}
            <div className="form-group full-width">
              <label>Years of experience</label>
              <div className="radio-group-horizontal flex-wrap">
                {experienceOptions.map(opt => (
                  <div 
                    key={opt} 
                    className={`radio-card sm ${formData.experience === opt ? 'selected' : ''}`}
                    onClick={() => setExperience(opt)}
                  >
                    <div className={`radio-circle ${formData.experience === opt ? 'checked' : ''}`}></div>
                    <span>{opt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Current CTC */}
            <div className="form-group full-width">
              <label>Current CTC (optional)</label>
              <div className="radio-group-horizontal flex-wrap">
                {ctcOptions.map(opt => (
                  <div 
                    key={opt} 
                    className={`radio-card sm ${formData.currentCTC === opt ? 'selected' : ''}`}
                    onClick={() => setCTC(opt)}
                  >
                    <div className={`radio-circle ${formData.currentCTC === opt ? 'checked' : ''}`}></div>
                    <span>{opt}</span>
                  </div>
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
