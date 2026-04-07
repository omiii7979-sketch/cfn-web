import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';

export default function OnboardingStep3() {
  const navigate = useNavigate();

  const [selectedRoles, setSelectedRoles] = useState(['Data & Analytics', 'UI/ UX Design']);
  const [expectedCTC, setExpectedCTC] = useState('Open to Discussion');
  const [noticePeriod, setNoticePeriod] = useState('Immediate');
  const [locations, setLocations] = useState(['Pune', 'Mumbai', 'Remote', 'Open to any']);
  const [locationInput, setLocationInput] = useState('');

  const jobRoles = [
    'Data & Analytics', 'UI/ UX Design', 'Marketing', 'Finance', 'HR',
    'Content', 'Operations', 'Sales', 'Product', 'Engineering'
  ];

  const salaryOptions = [
    'Under ₹3 LPA', '₹3-5 LPA', '₹5-8 LPA', '₹8-12 LPA', '₹12+ LPA', 'Open to Discussion'
  ];

  const noticeOptions = ['Immediate', '15 days', '30 days', '45 days', '60 days', '90 days'];

  const toggleRole = (role) => {
    if (selectedRoles.includes(role)) {
      setSelectedRoles(selectedRoles.filter(r => r !== role));
    } else {
      setSelectedRoles([...selectedRoles, role]);
    }
  };

  const removeLocation = (loc) => {
    setLocations(locations.filter(l => l !== loc));
  };

  const handleLocationSubmit = (e) => {
    if (e.key === 'Enter' && locationInput.trim()) {
      if (!locations.includes(locationInput.trim())) {
        setLocations([...locations, locationInput.trim()]);
      }
      setLocationInput('');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col px-[10%] py-10 font-['Inter',system-ui,sans-serif] max-md:px-5 max-md:py-8">
      <div className="max-w-[1100px] w-full mx-auto">
        <div className="flex justify-between items-center mb-10">
          <button className="flex items-center gap-2 bg-transparent border-none text-slate-500 text-base font-medium cursor-pointer hover:text-slate-800 transition-colors duration-300" onClick={() => navigate(-1)}>
            <ChevronLeft size={20} />
            Back
          </button>
          <ProgressBar currentStep={3} totalSteps={4} />
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-5 bg-orange-50 text-orange-500">
          <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
          Working · want to switch
        </div>

        <div className="mb-10">
          <h1 className="text-[32px] text-slate-800 font-bold mb-2">Job Preference</h1>
          <p className="text-base text-slate-500">What does your dream switch look like?</p>
        </div>

        <div className="flex flex-col gap-10">
          {/* Preferred Job Roles */}
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline gap-3">
              <label className="text-lg font-semibold text-slate-800">Preferred job roles</label>
              <span className="text-sm text-slate-500">{selectedRoles.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {jobRoles.map(role => (
                <button
                  key={role}
                  className={`px-[18px] py-2 border-[1.5px] rounded-full text-sm font-medium cursor-pointer transition-all duration-300 ${selectedRoles.includes(role) ? 'border-[#3b5998] bg-[#e8effa] text-[#3b5998] font-semibold' : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50'}`}
                  onClick={() => toggleRole(role)}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          {/* Expected CTC */}
          <div className="flex flex-col gap-4">
            <label className="text-lg font-semibold text-slate-800">Expected CTC (optional)</label>
            <div className="flex gap-3 flex-wrap">
              {salaryOptions.map(option => (
                <div
                  key={option}
                  className={`flex items-center gap-2.5 px-[18px] py-2.5 border-[1.5px] rounded-xl cursor-pointer transition-all duration-300 bg-white ${expectedCTC === option ? 'border-[#3b5998] bg-[#e8effa]' : 'border-slate-200'}`}
                  onClick={() => setExpectedCTC(option)}
                >
                  <div className={`w-4 h-4 border-[1.5px] rounded-full flex items-center justify-center ${expectedCTC === option ? 'border-[#3b5998] bg-[#3b5998]' : 'border-slate-300'}`}>
                    {expectedCTC === option && <span className="w-1.5 h-1.5 bg-white rounded-full"></span>}
                  </div>
                  <span className={`text-sm font-medium ${expectedCTC === option ? 'text-slate-800 font-semibold' : 'text-slate-500'}`}>{option}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Notice Period */}
          <div className="flex flex-col gap-4">
            <label className="text-lg font-semibold text-slate-800">Notice period</label>
            <div className="flex gap-3 flex-wrap">
              {noticeOptions.map(opt => (
                <div
                  key={opt}
                  className={`flex items-center gap-2.5 px-[18px] py-2.5 border-[1.5px] rounded-xl cursor-pointer transition-all duration-300 bg-white ${noticePeriod === opt ? 'border-[#3b5998] bg-[#e8effa]' : 'border-slate-200'}`}
                  onClick={() => setNoticePeriod(opt)}
                >
                  <div className={`w-4 h-4 border-[1.5px] rounded-full flex items-center justify-center ${noticePeriod === opt ? 'border-[#3b5998] bg-[#3b5998]' : 'border-slate-300'}`}>
                    {noticePeriod === opt && <span className="w-1.5 h-1.5 bg-white rounded-full"></span>}
                  </div>
                  <span className={`text-sm font-medium ${noticePeriod === opt ? 'text-slate-800 font-semibold' : 'text-slate-500'}`}>{opt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Preferred Location */}
          <div className="flex flex-col gap-4">
            <label className="text-lg font-semibold text-slate-800">Preferred location</label>
            <div className="w-full max-w-[500px]">
              <input
                type="text"
                placeholder="Types your city..."
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                onKeyDown={handleLocationSubmit}
                className="w-full px-5 py-4 bg-white border-2 border-slate-200 rounded-xl text-[15px] text-slate-800 transition-colors duration-300 focus:outline-none focus:border-[#3b5998]"
              />
            </div>
            <div className="flex flex-wrap gap-2.5">
              {locations.map(loc => (
                <span key={loc} className="flex items-center gap-2 px-3.5 py-1.5 bg-slate-100 text-slate-600 rounded-[10px] text-[13px] font-semibold">
                  {loc}
                  <X size={14} onClick={() => removeLocation(loc)} className="cursor-pointer text-slate-400 hover:text-red-500" />
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-end mt-10">
            <button
              className="flex items-center gap-2.5 px-[50px] py-3.5 bg-[#3b5998] text-white border-none rounded-xl text-base font-semibold cursor-pointer transition-all duration-300 shadow-[0_4px_20px_rgba(59,89,152,0.15)] hover:bg-[#2d4373] hover:-translate-y-0.5"
              onClick={() => navigate('/onboarding/working/step-4')}
            >
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
