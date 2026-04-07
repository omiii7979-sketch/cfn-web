import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';

export default function OnboardingStep4() {
  const navigate = useNavigate();

  const [selectedLanguages, setSelectedLanguages] = useState(['English', 'Hindi']);
  const [selectedSkills, setSelectedSkills] = useState(['Figma', 'MS Excel']);
  const [learningNow, setLearningNow] = useState('');
  const [learningMethods, setLearningMethods] = useState(['YouTube/ Free Courses', 'Udemy/ Coursera']);

  const languages = ['English', 'Hindi', 'Marathi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Gujarati'];
  const toolsAndSkills = [
    'Figma', 'MS Excel', 'Python', 'Java', 'SQL', 'Photoshop', 'Canva',
    'Power BI', 'After Effects', 'None Yet', 'None Yet', 'None Yet'
  ];

  const methods = ['YouTube/ Free Courses', 'Udemy/ Coursera', 'Self Taught', 'Boot Camp', 'Institute', 'Other'];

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

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-5 bg-violet-50 text-violet-500">
          <span className="w-1.5 h-1.5 bg-violet-500 rounded-full"></span>
          Gap year - upskilling
        </div>

        <div className="mb-10">
          <h1 className="text-4xl text-slate-800 font-bold mb-2 max-md:text-[28px]">Skills & learning</h1>
          <p className="text-base text-slate-500">What are you working on?</p>
        </div>

        <div className="flex flex-col gap-10">
          {/* Languages Known */}
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline gap-3 mb-1">
              <label className="text-lg font-semibold text-slate-800">Languages Known</label>
              <span className="text-[13px] text-slate-500">{selectedLanguages.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {languages.map(lang => (
                <button
                  key={lang}
                  className={`px-[18px] py-2 border-[1.5px] border-slate-200 rounded-full bg-white text-slate-500 text-sm font-medium cursor-pointer transition-all duration-300 hover:border-slate-300 ${selectedLanguages.includes(lang) ? '!border-[#3b5998] !bg-[#e8effa] !text-[#3b5998] !font-semibold' : ''}`}
                  onClick={() => toggleSelection(lang, selectedLanguages, setSelectedLanguages)}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Current skills */}
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline gap-3 mb-1">
              <label className="text-lg font-semibold text-slate-800">Current skills (select what you know)</label>
              <span className="text-[13px] text-slate-500">{selectedSkills.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {toolsAndSkills.map((tool, idx) => (
                <button
                  key={`${tool}-${idx}`}
                  className={`px-[18px] py-2 border-[1.5px] border-slate-200 rounded-full bg-white text-slate-500 text-sm font-medium cursor-pointer transition-all duration-300 hover:border-slate-300 ${selectedSkills.includes(tool) ? '!border-[#3b5998] !bg-[#e8effa] !text-[#3b5998] !font-semibold' : ''}`}
                  onClick={() => tool !== 'None Yet' && toggleSelection(tool, selectedSkills, setSelectedSkills)}
                >
                  {tool}
                </button>
              ))}
            </div>
          </div>

          {/* What are you learning now? */}
          <div className="flex flex-col gap-4">
            <label className="text-lg font-semibold text-slate-800">What are you learning right now?</label>
            <div className="w-full max-w-[500px]">
              <input
                type="text"
                placeholder="e.g. Python, Digital Marketing"
                value={learningNow}
                onChange={(e) => setLearningNow(e.target.value)}
                className="w-full px-5 py-4 bg-white border-2 border-slate-200 rounded-xl text-[15px] text-slate-800 transition-colors duration-300 focus:outline-none focus:border-[#3b5998]"
              />
            </div>
          </div>

          {/* How are you learning? */}
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline gap-3 mb-1">
              <label className="text-lg font-semibold text-slate-800">How are you learning?</label>
              <span className="text-[13px] text-slate-500">{learningMethods.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {methods.map(method => (
                <button
                  key={method}
                  className={`px-[18px] py-2 border-[1.5px] border-slate-200 rounded-full bg-white text-slate-500 text-sm font-medium cursor-pointer transition-all duration-300 hover:border-slate-300 ${learningMethods.includes(method) ? '!border-[#3b5998] !bg-[#e8effa] !text-[#3b5998] !font-semibold' : ''}`}
                  onClick={() => toggleSelection(method, learningMethods, setLearningMethods)}
                >
                  {method}
                </button>
              ))}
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
