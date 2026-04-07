import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';

export default function OnboardingStep4() {
  const navigate = useNavigate();

  const [selectedLanguages, setSelectedLanguages] = useState(['English', 'Hindi']);
  const [selectedSkills, setSelectedSkills] = useState(['Figma', 'MS Excel']);
  const [certifications, setCertifications] = useState('');
  const [expectedCTC, setExpectedCTC] = useState('Open to Discussion');
  const [interviewsGiven, setInterviewsGiven] = useState('None');

  const languages = ['English', 'Hindi', 'Marathi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Gujarati'];
  const toolsAndSkills = [
    'Figma', 'MS Excel', 'Python', 'Java', 'SQL', 'Photoshop', 'Canva',
    'Power BI', 'After Effects', 'None Yet', 'None Yet', 'None Yet'
  ];

  const salaryOptions = [
    'Under ₹3 LPA', '₹3-5 LPA', '₹5-8 LPA', '₹8-12 LPA', '₹12+ LPA', 'Open to Discussion'
  ];

  const interviewOptions = ['None', '1-5', '5+'];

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

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-5 bg-green-50 text-green-500">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
          Recently graduated
        </div>

        <div className="mb-10">
          <h1 className="text-4xl text-slate-800 font-bold mb-2">Skills & Experience</h1>
          <p className="text-base text-slate-500">What have you worked with?</p>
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
                  className={`px-[18px] py-2 border-[1.5px] border-slate-200 rounded-full bg-white text-slate-500 text-sm font-medium cursor-pointer transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 ${selectedLanguages.includes(lang) ? '!border-[#3b5998] !bg-[#e8effa] !text-[#3b5998] !font-semibold' : ''}`}
                  onClick={() => toggleSelection(lang, selectedLanguages, setSelectedLanguages)}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Tools & Skills */}
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline gap-3">
              <label className="text-lg font-semibold text-slate-800">Skills (select all that apply)</label>
              <span className="text-sm text-slate-500">{selectedSkills.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {toolsAndSkills.map((tool, idx) => (
                <button
                  key={`${tool}-${idx}`}
                  className={`px-[18px] py-2 border-[1.5px] border-slate-200 rounded-full bg-white text-slate-500 text-sm font-medium cursor-pointer transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 ${selectedSkills.includes(tool) ? '!border-[#3b5998] !bg-[#e8effa] !text-[#3b5998] !font-semibold' : ''}`}
                  onClick={() => tool !== 'None Yet' && toggleSelection(tool, selectedSkills, setSelectedSkills)}
                >
                  {tool}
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
                className="w-full px-5 py-4 bg-white border-2 border-slate-200 rounded-xl text-[15px] text-slate-800 transition-colors duration-300 focus:outline-none focus:border-[#3b5998]"
              />
            </div>
          </div>

          {/* Expected CTC */}
          <div className="flex flex-col gap-4">
            <label className="text-lg font-semibold text-slate-800">Expected CTC</label>
            <div className="flex flex-wrap gap-3">
              {salaryOptions.map(option => {
                const checked = expectedCTC === option;
                return (
                  <div
                    key={option}
                    className={`flex items-center gap-3 px-5 py-2.5 border-[1.5px] border-slate-200 rounded-xl cursor-pointer transition-all duration-300 bg-white ${checked ? '!border-[#3b5998] !bg-[#e8effa]' : ''}`}
                    onClick={() => setExpectedCTC(option)}
                  >
                    <div className={`w-[18px] h-[18px] border-[1.5px] rounded-full flex items-center justify-center ${checked ? 'border-[#3b5998] bg-[#3b5998]' : 'border-slate-300'}`}>
                      {checked && <span className="w-2 h-2 bg-white rounded-full"></span>}
                    </div>
                    <span className={`text-sm font-medium text-slate-500 ${checked ? '!text-slate-800 !font-semibold' : ''}`}>{option}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Smart Field - Interviews */}
          <div className="flex flex-col gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Star size={16} fill="#3b5998" className="text-[#3b5998]" />
              <span className="text-base font-semibold text-slate-800">Smart field - How many interviews have you given so far?</span>
            </div>
            <div className="flex gap-3">
              {interviewOptions.map(opt => {
                const checked = interviewsGiven === opt;
                return (
                  <div
                    key={opt}
                    className={`flex items-center gap-3 px-6 py-2.5 border-[1.5px] border-slate-200 rounded-xl cursor-pointer transition-all duration-300 bg-white flex-1 max-w-[150px] ${checked ? '!border-[#3b5998] !bg-[#e8effa]' : ''}`}
                    onClick={() => setInterviewsGiven(opt)}
                  >
                    <div className={`w-[18px] h-[18px] border-[1.5px] rounded-full flex items-center justify-center ${checked ? 'border-[#3b5998] bg-[#3b5998]' : 'border-slate-300'}`}>
                      {checked && <span className="w-2 h-2 bg-white rounded-full"></span>}
                    </div>
                    <span className={`text-sm font-medium text-slate-500 ${checked ? '!text-slate-800 !font-semibold' : ''}`}>{opt}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end mt-5">
            <button
              className="flex items-center gap-2.5 px-[50px] py-4 bg-[#3b5998] text-white border-none rounded-[14px] text-base font-bold cursor-pointer transition-all duration-300 shadow-[0_4px_25px_rgba(59,89,152,0.25)] hover:bg-[#2d4373] hover:-translate-y-0.5 hover:shadow-[0_6px_30px_rgba(59,89,152,0.35)]"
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
