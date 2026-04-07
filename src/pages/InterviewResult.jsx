import React from 'react';

export default function InterviewResult({ onBack }) {
  return (
    <div className="w-full flex-col items-center bg-[#FAFAFC] pb-20 pt-10 min-h-[calc(100vh-80px)]">
      <div className="w-full flex justify-center">
        <div className="w-full xl:w-[900px] lg:w-[800px] bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col items-center">
          
          {/* Main 70% Donut Chart */}
          <div className="w-[280px] h-[280px] shrink-0 relative flex items-center justify-center mb-6 mt-4">
            {/* Base Track */}
            <div className="absolute inset-0 rounded-full border-[28px] border-[#F4F5F7]"></div>
            
            {/* Progress Arc - 70% */}
            <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="result-score-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A4B3FB" />
                  <stop offset="50%" stopColor="#C4B5FF" />
                  <stop offset="100%" stopColor="#FCCBEB" />
                </linearGradient>
              </defs>
              <circle
                cx="50"
                cy="50"
                r="36"
                fill="transparent"
                stroke="url(#result-score-gradient)"
                strokeWidth="14"
                strokeDasharray="226" 
                strokeDashoffset="67.8"
                strokeLinecap="round"
              />
            </svg>
            
            <div className="flex flex-col items-center justify-center mt-2">
              <h2 className="text-[52px] font-semibold text-[#1F2937] leading-none tracking-tight mb-1">70%</h2>
              <p className="text-[#6B7280] text-[17px] font-medium">Overall</p>
            </div>
          </div>

          <h2 className="text-[28px] font-medium text-[#1F2937] mb-1">Good attempt!</h2>
          <p className="text-[#6B7280] text-[16px] mb-12">Above 55% of users</p>

          {/* 3 Circular Small Progress */}
          <div className="flex gap-16 mb-12 max-md:gap-8 max-sm:gap-4 flex-wrap justify-center">
            {[1, 2, 3].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="w-[70px] h-[70px] relative flex items-center justify-center mb-3">
                  <div className="absolute inset-0 rounded-full border-[8px] border-[#F4F5F7]"></div>
                  <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="transparent"
                      stroke="#3C5898"
                      strokeWidth="16"
                      strokeDasharray="264" 
                      strokeDashoffset="66"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="text-[14px] font-bold text-[#1F2937]">75%</span>
                </div>
                <span className="text-[14px] font-medium text-[#1F2937]">Confidence</span>
              </div>
            ))}
          </div>

          {/* Strengths & Areas for Improvement */}
          <div className="flex w-full gap-6 max-md:flex-col">
            <div className="flex-1 bg-[#F0FDF4] p-6 rounded-2xl">
              <h3 className="text-[#22C55E] text-[18px] font-medium mb-3">Strengths</h3>
              <ul className="text-[#22C55E] text-[14px] leading-relaxed pl-4 list-disc space-y-2">
                <li>Structured responses using STAR method</li>
                <li>Maintained a steady speaking pace (~130 WPM)</li>
              </ul>
            </div>
            
            <div className="flex-1 bg-[#F8FAFC] p-6 rounded-2xl border border-gray-50">
              <h3 className="text-[#475569] text-[18px] font-medium mb-3">Areas for Improvement</h3>
              <ul className="text-[#647087] text-[14px] leading-relaxed pl-4 list-disc space-y-2">
                <li>Improve confidence while speaking</li>
                <li>Voice inconsistency in a few responses. Practice speaking aloud</li>
                <li>Include clear outcomes in answers (e.g. "As a result...")</li>
              </ul>
            </div>
          </div>

          {/* Action button to return to interviews */}
          <div className="mt-10">
            <button 
              onClick={onBack}
              className="bg-[#415F9D] text-white py-3 px-10 rounded-xl text-[15px] font-medium shadow-sm hover:bg-[#324B7F] transition-colors"
            >
              Back to Interviews
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
