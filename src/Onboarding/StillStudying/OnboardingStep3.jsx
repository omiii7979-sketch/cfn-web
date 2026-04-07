import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';

export default function OnboardingStep3() {
  const navigate = useNavigate();

  const [selectedInterests, setSelectedInterests] = useState(['Data & Analytics', 'UI/ UX Design']);
  const [selectedTypes, setSelectedTypes] = useState(['Part Time', 'Full Time']);
  const [locations, setLocations] = useState(['Pune', 'Mumbai', 'Remote', 'Open to any']);
  const [locationInput, setLocationInput] = useState('');

  const interestAreas = [
    'Data & Analytics', 'UI/ UX Design', 'Marketing', 'Finance', 'HR',
    'Content', 'Operations', 'Sales', 'Product', 'Engineering'
  ];

  const internshipTypes = ['Part Time', 'Full Time', 'Remote'];

  const toggleSelection = (item, list, setList) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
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

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-5 bg-[#e8effa] text-[#3b5998]">
          <span className="w-1.5 h-1.5 bg-[#3b5998] rounded-full"></span>
          Still Studying
        </div>

        <div className="mb-10">
          <h1 className="text-4xl text-slate-800 font-bold mb-2 max-md:text-[28px]">Your Preferences</h1>
          <p className="text-base text-slate-500">Help us match you to the right internships.</p>
        </div>

        <div className="flex flex-col gap-10">
          {/* Career Interest Areas */}
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline gap-3">
              <label className="text-lg font-semibold text-slate-800">Career interest areas</label>
              <span className="text-sm text-slate-500">{selectedInterests.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {interestAreas.map(area => (
                <button
                  key={area}
                  className={`px-[18px] py-2 border-[1.5px] rounded-full text-sm font-medium cursor-pointer transition-all duration-300 ${selectedInterests.includes(area) ? 'border-[#3b5998] bg-[#e8effa] text-[#3b5998] font-semibold' : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50'}`}
                  onClick={() => toggleSelection(area, selectedInterests, setSelectedInterests)}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* Internship Type */}
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline gap-3">
              <label className="text-lg font-semibold text-slate-800">Internship Type</label>
              <span className="text-sm text-slate-500">{selectedTypes.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {internshipTypes.map(type => (
                <button
                  key={type}
                  className={`px-[18px] py-2 border-[1.5px] rounded-full text-sm font-medium cursor-pointer transition-all duration-300 ${selectedTypes.includes(type) ? 'border-[#3b5998] bg-[#e8effa] text-[#3b5998] font-semibold' : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50'}`}
                  onClick={() => toggleSelection(type, selectedTypes, setSelectedTypes)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Preferred Locations */}
          <div className="flex flex-col gap-4">
            <label className="text-lg font-semibold text-slate-800">Preferred Locations</label>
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
            <div className="flex flex-wrap gap-2.5 mt-1">
              {locations.map(loc => (
                <span key={loc} className="flex items-center gap-2 px-3.5 py-1.5 bg-slate-100 text-slate-600 rounded-[10px] text-[13px] font-semibold">
                  {loc}
                  <X size={14} onClick={() => removeLocation(loc)} className="cursor-pointer text-slate-400 hover:text-red-500 transition-colors duration-300" />
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-end mt-5">
            <button
              className="flex items-center gap-2.5 px-[50px] py-3.5 text-white border-none rounded-xl text-base font-semibold transition-all duration-300 bg-[#3b5998] cursor-pointer shadow-[0_4px_20px_rgba(59,89,152,0.15)] hover:bg-[#2d4373] hover:-translate-y-0.5"
              onClick={() => navigate('/onboarding/studying/step-4')}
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
