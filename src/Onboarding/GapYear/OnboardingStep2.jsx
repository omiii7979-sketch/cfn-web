import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';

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
    <div className="min-h-screen bg-white flex flex-col px-[10%] py-10 font-['Inter',system-ui,sans-serif] max-md:px-5 max-md:py-8">
      <div className="max-w-[1100px] w-full mx-auto">
        <div className="flex justify-between items-center mb-10">
          <button className="flex items-center gap-2 bg-transparent border-none text-slate-500 text-base font-medium cursor-pointer hover:text-slate-800 transition-colors duration-300" onClick={() => navigate(-1)}>
            <ChevronLeft size={20} />
            Back
          </button>
          <ProgressBar currentStep={2} totalSteps={4} />
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-5 bg-violet-50 text-violet-500">
          <span className="w-1.5 h-1.5 bg-violet-500 rounded-full"></span>
          Gap year - upskilling
        </div>

        <div className="mb-10">
          <h1 className="text-4xl text-slate-800 font-bold mb-2 max-md:text-[28px]">Your Background</h1>
          <p className="text-base text-slate-500">Help us understand where you are.</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); navigate('/onboarding/gap-year/step-3'); }}>
          <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
            <div className="flex flex-col gap-2.5">
              <label className="text-sm font-semibold text-slate-700">Last qualification</label>
              <input
                type="text"
                name="lastQualification"
                placeholder="12th/ HSC"
                value={formData.lastQualification}
                onChange={handleChange}
                required
                className="px-5 py-4 bg-slate-50 border-[1.5px] border-transparent rounded-xl text-[15px] text-slate-800 transition-all duration-300 focus:outline-none focus:bg-white focus:border-[#3b5998] focus:shadow-[0_0_0_4px_rgba(59,89,152,0.1)]"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-sm font-semibold text-slate-700">Last Job role (if any - optional)</label>
              <input
                type="text"
                name="lastJobRole"
                placeholder="e.g. Junior Analyst, Associate"
                value={formData.lastJobRole}
                onChange={handleChange}
                className="px-5 py-4 bg-slate-50 border-[1.5px] border-transparent rounded-xl text-[15px] text-slate-800 transition-all duration-300 focus:outline-none focus:bg-white focus:border-[#3b5998] focus:shadow-[0_0_0_4px_rgba(59,89,152,0.1)]"
              />
            </div>

            <div className="flex flex-col gap-2.5 col-span-2 mt-5 max-md:col-span-1">
              <div className="flex items-baseline gap-3 mb-1">
                <label className="text-sm font-semibold text-slate-700">Reasons for gap</label>
                <span className="text-[13px] text-slate-500">{formData.reasons.length} selected</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {gapReasons.map(reason => (
                  <button
                    key={reason}
                    type="button"
                    className={`px-[18px] py-2 border-[1.5px] border-slate-200 rounded-full bg-white text-slate-500 text-sm font-medium cursor-pointer transition-all duration-300 hover:border-slate-300 ${formData.reasons.includes(reason) ? '!border-[#3b5998] !bg-[#e8effa] !text-[#3b5998] !font-semibold' : ''}`}
                    onClick={() => toggleReason(reason)}
                  >
                    {reason}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end mt-10">
            <button
              type="submit"
              className={`flex items-center gap-2.5 px-[50px] py-3.5 bg-[#3b5998] text-white border-none rounded-xl text-base font-semibold cursor-pointer transition-all duration-300 shadow-[0_4px_20px_rgba(59,89,152,0.15)] hover:bg-[#2d4373] hover:-translate-y-0.5 ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}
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
