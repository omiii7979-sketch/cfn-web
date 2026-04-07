import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';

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
    <div className="min-h-screen bg-white flex flex-col px-[10%] py-10 font-['Inter',system-ui,sans-serif] max-md:px-5 max-md:py-8">
      <div className="max-w-[1100px] w-full mx-auto">
        <div className="flex justify-between items-center mb-10">
          <button className="flex items-center gap-2 bg-transparent border-none text-slate-500 text-base font-medium cursor-pointer hover:text-slate-800 transition-colors duration-300" onClick={() => navigate(-1)}>
            <ChevronLeft size={20} />
            Back
          </button>
          <ProgressBar currentStep={2} totalSteps={4} />
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-5 bg-[#e8effa] text-[#3b5998]">
          <span className="w-1.5 h-1.5 bg-[#3b5998] rounded-full"></span>
          Still Studying
        </div>

        <div className="mb-10">
          <h1 className="text-4xl text-slate-800 font-bold mb-2 max-md:text-[28px]">About your studies</h1>
          <p className="text-base text-slate-500">Tell us your academic background.</p>
        </div>

        <form className="flex flex-col gap-10" onSubmit={(e) => { e.preventDefault(); navigate('/onboarding/studying/step-3'); }}>
          <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1 max-md:gap-5">
            <div className="flex flex-col gap-2.5">
              <label className="text-sm font-semibold text-slate-700">Degree / stream</label>
              <input
                type="text"
                name="degree"
                placeholder="B.com - Commerce"
                value={formData.degree}
                onChange={handleChange}
                required
                className="px-5 py-4 bg-slate-50 border-[1.5px] border-transparent rounded-xl text-[15px] text-slate-800 placeholder:text-slate-400 transition-all duration-300 focus:outline-none focus:bg-white focus:border-[#3b5998] focus:shadow-[0_0_0_4px_rgba(59,89,152,0.1)]"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-sm font-semibold text-slate-700">College / university name</label>
              <input
                type="text"
                name="college"
                placeholder="e.g. Savitribai Phule Pune University"
                value={formData.college}
                onChange={handleChange}
                required
                className="px-5 py-4 bg-slate-50 border-[1.5px] border-transparent rounded-xl text-[15px] text-slate-800 placeholder:text-slate-400 transition-all duration-300 focus:outline-none focus:bg-white focus:border-[#3b5998] focus:shadow-[0_0_0_4px_rgba(59,89,152,0.1)]"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-sm font-semibold text-slate-700">Branch / specialisation</label>
              <input
                type="text"
                name="branch"
                placeholder="Finance"
                value={formData.branch}
                onChange={handleChange}
                required
                className="px-5 py-4 bg-slate-50 border-[1.5px] border-transparent rounded-xl text-[15px] text-slate-800 placeholder:text-slate-400 transition-all duration-300 focus:outline-none focus:bg-white focus:border-[#3b5998] focus:shadow-[0_0_0_4px_rgba(59,89,152,0.1)]"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-sm font-semibold text-slate-700">Expected passing year</label>
              <input
                type="text"
                name="passingYear"
                placeholder="2025"
                value={formData.passingYear}
                onChange={handleChange}
                required
                className="px-5 py-4 bg-slate-50 border-[1.5px] border-transparent rounded-xl text-[15px] text-slate-800 placeholder:text-slate-400 transition-all duration-300 focus:outline-none focus:bg-white focus:border-[#3b5998] focus:shadow-[0_0_0_4px_rgba(59,89,152,0.1)]"
              />
            </div>
          </div>

          <div className="flex justify-end mt-5">
            <button
              type="submit"
              className={`flex items-center gap-2.5 px-[50px] py-3.5 text-white border-none rounded-xl text-base font-semibold transition-all duration-300 ${isFormValid ? 'bg-[#3b5998] cursor-pointer shadow-[0_4px_20px_rgba(59,89,152,0.15)] hover:bg-[#2d4373] hover:-translate-y-0.5' : 'bg-slate-300 cursor-not-allowed'}`}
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
