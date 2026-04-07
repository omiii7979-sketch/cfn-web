import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';

export default function OnboardingStep4() {
  const navigate = useNavigate();

  const [selectedLanguages, setSelectedLanguages] = useState(['English', 'Hindi']);
  const [selectedSkills, setSelectedSkills] = useState(['Figma', 'MS Excel']);
  const [switchReasons, setSwitchReasons] = useState(['Salary Growth', 'Career Growth']);
  const [certifications, setCertifications] = useState('');
  const [searchStatus, setSearchStatus] = useState('Actively Looking');
  const [joiningStatus, setJoiningStatus] = useState('Immediate');

  const languages = ['English', 'Hindi', 'Marathi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Gujarati'];
  const toolsAndSkills = [
    'Figma', 'MS Excel', 'Python', 'Java', 'SQL', 'Photoshop', 'Canva',
    'Power BI', 'After Effects', 'None Yet', 'None Yet', 'None Yet'
  ];

  const reasons = [
    'Salary Growth', 'Career Growth', 'Better Role', 'Work-Life Balance',
    'Toxic Workplace', 'Remote Opportunity', 'Other'
  ];

  const toggleSelection = (item, list, setList) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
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
          <ProgressBar currentStep={4} totalSteps={4} />
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-5 bg-orange-50 text-orange-500">
          <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
          Working · want to switch
        </div>

        <div className="mb-10">
          <h1 className="text-[32px] text-slate-800 font-bold mb-2">Skills & switch reason</h1>
          <p className="text-base text-slate-500">What does your dream switch look like?</p>
        </div>

        <div className="flex flex-col gap-10">
          {/* Languages Known */}
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline gap-3">
              <label className="text-lg font-semibold text-slate-800">Languages Known</label>
              <span className="text-sm text-slate-500">{selectedLanguages.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {languages.map(lang => (
                <button
                  key={lang}
                  className={`px-[18px] py-2 border-[1.5px] rounded-full text-sm font-medium cursor-pointer transition-all duration-300 ${selectedLanguages.includes(lang) ? 'border-[#3b5998] bg-[#e8effa] text-[#3b5998] font-semibold' : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50'}`}
                  onClick={() => toggleSelection(lang, selectedLanguages, setSelectedLanguages)}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Your skills and tools */}
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline gap-3">
              <label className="text-lg font-semibold text-slate-800">Your skills and tools</label>
              <span className="text-sm text-slate-500">{selectedSkills.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {toolsAndSkills.map((tool, idx) => (
                <button
                  key={`${tool}-${idx}`}
                  className={`px-[18px] py-2 border-[1.5px] rounded-full text-sm font-medium cursor-pointer transition-all duration-300 ${selectedSkills.includes(tool) ? 'border-[#3b5998] bg-[#e8effa] text-[#3b5998] font-semibold' : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50'}`}
                  onClick={() => tool !== 'None Yet' && toggleSelection(tool, selectedSkills, setSelectedSkills)}
                >
                  {tool}
                </button>
              ))}
            </div>
          </div>

          {/* Why do you want to switch? */}
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline gap-3">
              <label className="text-lg font-semibold text-slate-800">Why do you want to switch?</label>
              <span className="text-sm text-slate-500">{switchReasons.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {reasons.map(reason => (
                <button
                  key={reason}
                  className={`px-[18px] py-2 border-[1.5px] rounded-full text-sm font-medium cursor-pointer transition-all duration-300 ${switchReasons.includes(reason) ? 'border-[#3b5998] bg-[#e8effa] text-[#3b5998] font-semibold' : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50'}`}
                  onClick={() => toggleSelection(reason, switchReasons, setSwitchReasons)}
                >
                  {reason}
                </button>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="flex flex-col gap-4">
            <label className="text-lg font-semibold text-slate-800">Certifications (if any)</label>
            <div className="w-full max-w-[500px]">
              <input
                type="text"
                placeholder="e.g. Google Analyst, AWS Cloud"
                value={certifications}
                onChange={(e) => setCertifications(e.target.value)}
                className="w-full px-5 py-4 bg-slate-50 border-[1.5px] border-transparent rounded-xl text-[15px] text-slate-800 transition-all duration-300 focus:outline-none focus:bg-white focus:border-[#3b5998] focus:shadow-[0_0_0_4px_rgba(59,89,152,0.1)]"
              />
            </div>
          </div>

          {/* Smart Fields */}
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-2">
                <Star size={16} fill="#3b5998" className="text-[#3b5998]" />
                <span className="text-sm font-semibold text-slate-800">Smart field - Are you actively looking or just exploring?</span>
              </div>
              <div className="flex gap-3 mt-2.5">
                {[
                  { label: 'Actively Looking', id: 'active' },
                  { label: 'Just Exploring', id: 'exploring' }
                ].map(item => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-2.5 px-6 py-2.5 border-[1.5px] rounded-xl cursor-pointer transition-all duration-300 bg-white flex-1 max-w-[250px] ${searchStatus === item.label ? 'border-[#3b5998] bg-[#e8effa]' : 'border-slate-200'}`}
                    onClick={() => setSearchStatus(item.label)}
                  >
                    <div className={`w-4 h-4 border-[1.5px] rounded-full flex items-center justify-center ${searchStatus === item.label ? 'border-[#3b5998] bg-[#3b5998]' : 'border-slate-300'}`}>
                      {searchStatus === item.label && <span className="w-1.5 h-1.5 bg-white rounded-full"></span>}
                    </div>
                    <span className={`text-sm font-medium ${searchStatus === item.label ? 'text-slate-800 font-semibold' : 'text-slate-500'}`}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-2">
                <Star size={16} fill="#3b5998" className="text-[#3b5998]" />
                <span className="text-sm font-semibold text-slate-800">Smart field - Open to urgent joining?</span>
              </div>
              <div className="flex gap-3 mt-2.5">
                {[
                  { label: 'Immediate', id: 'immediate' },
                  { label: 'Within 30 Days', id: '30days' },
                  { label: 'On Notice', id: 'notice' }
                ].map(item => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-2.5 px-6 py-2.5 border-[1.5px] rounded-xl cursor-pointer transition-all duration-300 bg-white flex-1 max-w-[250px] ${joiningStatus === item.label ? 'border-[#3b5998] bg-[#e8effa]' : 'border-slate-200'}`}
                    onClick={() => setJoiningStatus(item.label)}
                  >
                    <div className={`w-4 h-4 border-[1.5px] rounded-full flex items-center justify-center ${joiningStatus === item.label ? 'border-[#3b5998] bg-[#3b5998]' : 'border-slate-300'}`}>
                      {joiningStatus === item.label && <span className="w-1.5 h-1.5 bg-white rounded-full"></span>}
                    </div>
                    <span className={`text-sm font-medium ${joiningStatus === item.label ? 'text-slate-800 font-semibold' : 'text-slate-500'}`}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-end mt-10">
            <button
              className="flex items-center gap-2.5 px-[50px] py-4 bg-[#3b5998] text-white border-none rounded-[14px] text-base font-bold cursor-pointer transition-all duration-300 shadow-[0_4px_25px_rgba(59,89,152,0.25)] hover:bg-[#2d4373] hover:-translate-y-0.5 hover:shadow-[0_6px_30px_rgba(59,89,152,0.35)] mt-5"
              onClick={() => navigate('/onboarding/analyzing')}
            >
              Build My Career Plan
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
