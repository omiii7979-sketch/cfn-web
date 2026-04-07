import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';

export default function OnboardingStep4() {
  const navigate = useNavigate();

  const [selectedLanguages, setSelectedLanguages] = useState(['English', 'Hindi']);
  const [selectedSkills, setSelectedSkills] = useState(['Figma', 'MS Excel']);
  const [skillLevel, setSkillLevel] = useState('Beginner');
  const [confidence, setConfidence] = useState('Low');

  const languages = ['English', 'Hindi', 'Marathi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam', 'Gujarati'];
  const toolsAndSkills = [
    'Figma', 'MS Excel', 'Python', 'Java', 'SQL', 'Photoshop', 'Canva',
    'Power BI', 'After Effects', 'None Yet', 'None Yet', 'None Yet'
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

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-5 bg-[#e8effa] text-[#3b5998]">
          <span className="w-1.5 h-1.5 bg-[#3b5998] rounded-full"></span>
          Still Studying
        </div>

        <div className="mb-10">
          <h1 className="text-4xl text-slate-800 font-bold mb-2 max-md:text-[28px]">Skills & Tools</h1>
          <p className="text-base text-slate-500">Pick what you know. Be honest!</p>
        </div>

        <div className="flex flex-col gap-10">
          {/* Languages Known */}
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline gap-3">
              <label className="text-base font-semibold text-slate-800">Languages Known</label>
              <span className="text-[13px] text-slate-500">{selectedLanguages.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {languages.map(lang => (
                <button
                  key={lang}
                  className={`px-5 py-2 border-[1.5px] rounded-full text-sm font-medium cursor-pointer transition-all duration-300 ${selectedLanguages.includes(lang) ? 'border-[#3b5998] bg-[#e8effa] text-[#3b5998] font-semibold' : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'}`}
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
              <label className="text-base font-semibold text-slate-800">Tools & Skills (select all you know)</label>
              <span className="text-[13px] text-slate-500">{selectedSkills.length} selected</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {toolsAndSkills.map((tool, idx) => (
                <button
                  key={`${tool}-${idx}`}
                  className={`px-5 py-2 border-[1.5px] rounded-full text-sm font-medium cursor-pointer transition-all duration-300 ${selectedSkills.includes(tool) ? 'border-[#3b5998] bg-[#e8effa] text-[#3b5998] font-semibold' : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'}`}
                  onClick={() => tool !== 'None Yet' && toggleSelection(tool, selectedSkills, setSelectedSkills)}
                >
                  {tool}
                </button>
              ))}
            </div>
          </div>

          {/* Skill Level */}
          <div className="flex flex-col gap-4">
            <label className="text-base font-semibold text-slate-800">Skill level</label>
            <div className="flex gap-4">
              {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                <div
                  key={level}
                  className={`flex items-center gap-3 px-6 py-3 border-[1.5px] rounded-xl cursor-pointer transition-all duration-300 flex-1 max-w-[200px] ${skillLevel === level ? 'border-[#3b5998] bg-[#e8effa]' : 'border-slate-200'}`}
                  onClick={() => setSkillLevel(level)}
                >
                  <div className={`w-[18px] h-[18px] border-[1.5px] rounded-full flex items-center justify-center transition-all duration-300 ${skillLevel === level ? 'border-[#3b5998] bg-[#3b5998]' : 'border-slate-300'}`}>
                    {skillLevel === level && <span className="w-2 h-2 bg-white rounded-full"></span>}
                  </div>
                  <span className={`text-[15px] font-medium ${skillLevel === level ? 'text-slate-800 font-semibold' : 'text-slate-600'}`}>{level}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Confidence Level */}
          <div className="flex flex-col gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Star size={16} fill="#3b5998" className="text-[#3b5998]" />
              <span className="text-base font-semibold text-slate-800">Smart field - Your confidence level right now?</span>
            </div>
            <div className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
              {[
                { label: 'Low', emoji: '🙁' },
                { label: 'Medium', emoji: '😐' },
                { label: 'High', emoji: '🙂' }
              ].map(item => (
                <div
                  key={item.label}
                  className={`p-3 bg-white border-[1.5px] rounded-xl flex items-center justify-center gap-2.5 cursor-pointer transition-all duration-300 ${confidence === item.label ? 'border-[#3b5998] bg-[#e8effa]' : 'border-slate-200'}`}
                  onClick={() => setConfidence(item.label)}
                >
                  <span className="text-xl">{item.emoji}</span>
                  <span className={`text-sm font-semibold ${confidence === item.label ? 'text-[#3b5998]' : 'text-slate-500'}`}>{item.label}</span>
                </div>
              ))}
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
