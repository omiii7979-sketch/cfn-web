import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';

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
    <div className="min-h-screen bg-white flex flex-col px-[10%] py-10 font-['Inter',system-ui,sans-serif] max-md:px-5 max-md:py-8">
      <div className="max-w-[1100px] w-full mx-auto">
        <div className="flex justify-between items-center mb-10">
          <button className="flex items-center gap-2 bg-transparent border-none text-slate-500 text-base font-medium cursor-pointer hover:text-slate-800 transition-colors duration-300" onClick={() => navigate(-1)}>
            <ChevronLeft size={20} />
            Back
          </button>
          <ProgressBar currentStep={2} totalSteps={4} />
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-5 bg-orange-50 text-orange-500">
          <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
          Working · want to switch
        </div>

        <div className="mb-10">
          <h1 className="text-[32px] text-slate-800 font-bold mb-2">Your Education</h1>
          <p className="text-base text-slate-500">Tell us about your degree.</p>
        </div>

        <form className="flex flex-col" onSubmit={(e) => { e.preventDefault(); navigate('/onboarding/working/step-3'); }}>
          <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
            <div className="flex flex-col gap-2.5">
              <label className="text-sm font-semibold text-slate-700">Degree / stream</label>
              <input
                type="text"
                name="degree"
                placeholder="B.com - Commerce"
                value={formData.degree}
                onChange={handleChange}
                required
                className="px-5 py-4 bg-slate-50 border-[1.5px] border-transparent rounded-xl text-[15px] text-slate-800 transition-all duration-300 focus:outline-none focus:bg-white focus:border-[#3b5998] focus:shadow-[0_0_0_4px_rgba(59,89,152,0.1)]"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-sm font-semibold text-slate-700">Graduation Year</label>
              <input
                type="text"
                name="graduationYear"
                placeholder="2020"
                value={formData.graduationYear}
                onChange={handleChange}
                required
                className="px-5 py-4 bg-slate-50 border-[1.5px] border-transparent rounded-xl text-[15px] text-slate-800 transition-all duration-300 focus:outline-none focus:bg-white focus:border-[#3b5998] focus:shadow-[0_0_0_4px_rgba(59,89,152,0.1)]"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-sm font-semibold text-slate-700">CGPA / percentage (optional)</label>
              <input
                type="text"
                name="cgpa"
                placeholder="e.g. 7.8 CGPA or 72%"
                value={formData.cgpa}
                onChange={handleChange}
                className="px-5 py-4 bg-slate-50 border-[1.5px] border-transparent rounded-xl text-[15px] text-slate-800 transition-all duration-300 focus:outline-none focus:bg-white focus:border-[#3b5998] focus:shadow-[0_0_0_4px_rgba(59,89,152,0.1)]"
              />
            </div>
          </div>

          <div className="mb-10 mt-15">
            <h1 className="text-[32px] text-slate-800 font-bold mb-2">Your Current Role</h1>
            <p className="text-base text-slate-500">Tell us where you are professionally.</p>
          </div>

          <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
            <div className="flex flex-col gap-2.5">
              <label className="text-sm font-semibold text-slate-700">Current Company</label>
              <input
                type="text"
                name="currentCompany"
                placeholder="e.g. Infosys, TCS and any company"
                value={formData.currentCompany}
                onChange={handleChange}
                required
                className="px-5 py-4 bg-slate-50 border-[1.5px] border-transparent rounded-xl text-[15px] text-slate-800 transition-all duration-300 focus:outline-none focus:bg-white focus:border-[#3b5998] focus:shadow-[0_0_0_4px_rgba(59,89,152,0.1)]"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <label className="text-sm font-semibold text-slate-700">Current job role/ designation</label>
              <input
                type="text"
                name="currentRole"
                placeholder="e.g. Junior Analyst, Associate"
                value={formData.currentRole}
                onChange={handleChange}
                required
                className="px-5 py-4 bg-slate-50 border-[1.5px] border-transparent rounded-xl text-[15px] text-slate-800 transition-all duration-300 focus:outline-none focus:bg-white focus:border-[#3b5998] focus:shadow-[0_0_0_4px_rgba(59,89,152,0.1)]"
              />
            </div>

            {/* Years of Experience */}
            <div className="flex flex-col gap-2.5 col-span-2 max-md:col-span-1">
              <label className="text-sm font-semibold text-slate-700">Years of experience</label>
              <div className="flex gap-3 flex-wrap">
                {experienceOptions.map(opt => (
                  <div
                    key={opt}
                    className={`flex items-center gap-2.5 px-[18px] py-2.5 border-[1.5px] rounded-xl cursor-pointer transition-all duration-300 bg-white ${formData.experience === opt ? 'border-[#3b5998] bg-[#e8effa]' : 'border-slate-200'}`}
                    onClick={() => setExperience(opt)}
                  >
                    <div className={`w-4 h-4 border-[1.5px] rounded-full flex items-center justify-center ${formData.experience === opt ? 'border-[#3b5998] bg-[#3b5998]' : 'border-slate-300'}`}>
                      {formData.experience === opt && <span className="w-1.5 h-1.5 bg-white rounded-full"></span>}
                    </div>
                    <span className={`text-sm font-medium ${formData.experience === opt ? 'text-slate-800 font-semibold' : 'text-slate-500'}`}>{opt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Current CTC */}
            <div className="flex flex-col gap-2.5 col-span-2 max-md:col-span-1">
              <label className="text-sm font-semibold text-slate-700">Current CTC (optional)</label>
              <div className="flex gap-3 flex-wrap">
                {ctcOptions.map(opt => (
                  <div
                    key={opt}
                    className={`flex items-center gap-2.5 px-[18px] py-2.5 border-[1.5px] rounded-xl cursor-pointer transition-all duration-300 bg-white ${formData.currentCTC === opt ? 'border-[#3b5998] bg-[#e8effa]' : 'border-slate-200'}`}
                    onClick={() => setCTC(opt)}
                  >
                    <div className={`w-4 h-4 border-[1.5px] rounded-full flex items-center justify-center ${formData.currentCTC === opt ? 'border-[#3b5998] bg-[#3b5998]' : 'border-slate-300'}`}>
                      {formData.currentCTC === opt && <span className="w-1.5 h-1.5 bg-white rounded-full"></span>}
                    </div>
                    <span className={`text-sm font-medium ${formData.currentCTC === opt ? 'text-slate-800 font-semibold' : 'text-slate-500'}`}>{opt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end mt-10">
            <button
              type="submit"
              className="flex items-center gap-2.5 px-[50px] py-3.5 bg-[#3b5998] text-white border-none rounded-xl text-base font-semibold cursor-pointer transition-all duration-300 shadow-[0_4px_20px_rgba(59,89,152,0.15)] hover:bg-[#2d4373] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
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
