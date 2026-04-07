import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, TrendingUp, GraduationCap, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../components/ProgressBar';

export default function OnboardingStep1() {
  const [selectedOption, setSelectedOption] = useState(null);
  const navigate = useNavigate();

  const options = [
    {
      id: 'studying',
      icon: <BookOpen className="text-blue-500" />,
      title: 'Still Studying',
      subtitle: 'Looking for Internship + Skill Building',
      tag: 'Internship',
      tagColor: 'bg-blue-50 text-blue-500',
    },
    {
      id: 'switch',
      icon: <TrendingUp className="text-orange-500" />,
      title: 'Working, Want to Switch',
      subtitle: 'Employed but looking for Better Roles',
      tag: 'Switch',
      tagColor: 'bg-orange-50 text-orange-500',
    },
    {
      id: 'graduated',
      icon: <GraduationCap className="text-green-500" />,
      title: 'Recently Graduated',
      subtitle: 'Hunting for my First Full-Time Job',
      tag: 'First Job',
      tagColor: 'bg-green-50 text-green-500',
    },
    {
      id: 'upskilling',
      icon: <RefreshCw className="text-purple-500" />,
      title: 'Gap Year/ Upskilling',
      subtitle: 'Building skills, Restarting Career',
      tag: 'Restart',
      tagColor: 'bg-purple-50 text-purple-500',
    }
  ];

  const handleNavigate = () => {
    if (selectedOption === 'graduated') navigate('/onboarding/graduated/step-2');
    else if (selectedOption === 'switch') navigate('/onboarding/working/step-2');
    else if (selectedOption === 'upskilling') navigate('/onboarding/gap-year/step-2');
    else navigate('/onboarding/studying/step-2');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col px-[10%] py-10 font-['Inter',system-ui,sans-serif] max-md:px-5 max-md:py-8">
      <div className="max-w-[1100px] w-full mx-auto">
        <div className="flex justify-between items-center mb-15 max-md:mb-10">
          <button className="flex items-center gap-2 bg-transparent border-none text-slate-500 text-base font-medium cursor-pointer hover:text-slate-800 transition-colors duration-300" onClick={() => navigate(-1)}>
            <ChevronLeft size={20} />
            Back
          </button>
          <ProgressBar currentStep={1} totalSteps={4} />
        </div>

        <div className="mb-12">
          <h1 className="text-[32px] text-slate-800 font-bold mb-3 max-md:text-[26px]">Where are you right now?</h1>
          <p className="text-base text-slate-500">Your answer shapes your entire experience on Call for Naukri.</p>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-15 max-md:grid-cols-1 max-md:gap-4">
          {options.map((option) => (
            <div
              key={option.id}
              className={`flex justify-between items-center p-6 border-2 rounded-2xl cursor-pointer transition-all duration-300 bg-white hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(0,0,0,0.03)] ${selectedOption === option.id ? 'border-[#3b5998] bg-slate-50 shadow-[0_0_0_1px_#3b5998]' : 'border-slate-100'}`}
              onClick={() => setSelectedOption(option.id)}
            >
              <div className="flex items-center gap-5">
                <div className={`w-14 h-14 rounded-[14px] flex items-center justify-center ${option.tagColor.split(' ')[0]}`}>
                  {option.icon}
                </div>
                <div>
                  <h3 className="text-lg text-slate-800 font-semibold mb-1">{option.title}</h3>
                  <p className="text-sm text-slate-500">{option.subtitle}</p>
                </div>
              </div>
              <span className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${option.tagColor}`}>
                {option.tag}
              </span>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <button
            className="bg-transparent border-none text-slate-400 text-sm font-medium underline cursor-pointer hover:text-slate-500 transition-colors duration-300"
            onClick={handleNavigate}
          >
            Skip for now
          </button>
          <button
            className={`flex items-center gap-2.5 px-10 py-3.5 text-white border-none rounded-xl text-base font-semibold transition-all duration-300 ${selectedOption ? 'bg-[#3b5998] cursor-pointer shadow-[0_4px_20px_rgba(59,89,152,0.15)] hover:bg-[#2d4373] hover:-translate-y-0.5' : 'bg-slate-300 cursor-not-allowed'}`}
            disabled={!selectedOption}
            onClick={handleNavigate}
          >
            Next
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
