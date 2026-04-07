import React from 'react';

export default function SkillTestResult({ onBack }) {
  return (
    <div className="w-full flex justify-center bg-[#FAFAFC] pb-24 pt-6 px-4 min-h-screen">
      <div className="w-full xl:w-[900px] lg:w-[800px] flex flex-col items-center">
        
        <div className="bg-white rounded-[24px] p-12 shadow-[0_4px_30px_rgb(0,0,0,0.03)] border border-gray-50 w-full flex flex-col items-center relative">
          
          {/* Main 82% Chart */}
          <div className="flex justify-center mb-8 mt-4 relative w-[280px] h-[280px]">
            {/* Base Track */}
            <div className="absolute inset-0 rounded-full border-[24px] border-[#f6f7fa]"></div>
            
            {/* Progress Arc */}
            <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="skill-score-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A4B3FB" />
                  <stop offset="100%" stopColor="#FDE4F2" />
                </linearGradient>
              </defs>
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="transparent"
                stroke="url(#skill-score-gradient)"
                strokeWidth="12"
                strokeDasharray="239"
                strokeDashoffset="43"
                strokeLinecap="round"
              />
            </svg>
            
            <div className="flex flex-col items-center justify-center mt-2 absolute inset-0">
              <h2 className="text-[60px] font-semibold text-[#1F2937] leading-none tracking-tight">82%</h2>
            </div>
          </div>

          <h1 className="text-[28px] font-medium text-[#2D3852] mb-1">Excellent performance</h1>
          <p className="text-[15px] text-[#8490A5] mb-12">Top 18% of test takers</p>

          <div className="flex justify-center gap-12 sm:gap-20 mb-14 w-full">
            {/* 3 mini charts */}
            {[
              { label: "Formulas", score: 90 },
              { label: "Data Analysis", score: 78 },
              { label: "Pivot Tables", score: 65 }
            ].map((skill, idx) => {
               const r = 38;
               const circ = 2 * Math.PI * r;
               const dashOffset = circ * (1 - skill.score / 100);
               
               return (
                  <div key={idx} className="flex flex-col items-center text-center">
                    <div className="relative w-[85px] h-[85px] mb-4">
                       <div className="absolute inset-0 rounded-full border-[8px] border-[#f6f7fa]"></div>
                       <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r={r}
                            fill="transparent"
                            stroke="#415F9D"
                            strokeWidth="13"
                            strokeDasharray={circ}
                            strokeDashoffset={dashOffset}
                            strokeLinecap="round"
                          />
                       </svg>
                       <div className="flex flex-col items-center justify-center mt-0.5 absolute inset-0">
                          <span className="text-[17px] font-semibold text-[#1F2937]">{skill.score}%</span>
                       </div>
                    </div>
                    <span className="text-[14px] text-[#2D3852] font-medium">{skill.label}</span>
                  </div>
               )
            })}
          </div>

          {/* Badge Message */}
          <div className="w-full xl:w-[700px] border border-gray-100 rounded-2xl p-6 shadow-[0_2px_15px_rgb(0,0,0,0.02)] bg-[#FAFAFC] flex items-center gap-4 hover:border-gray-200 transition-colors">
            <span className="text-3xl filter drop-shadow opacity-90 -mt-1 ml-2 mr-1">🎉</span>
            <div>
               <h3 className="text-[15px] font-medium text-[#2D3852] mb-0.5">Excel Expert Badge Earned</h3>
               <p className="text-[13px] text-[#647087]">You've demonstrated strong proficiency in Excel skills</p>
            </div>
          </div>

          <button onClick={onBack} className="mt-12 bg-[#415F9D] text-white py-3 px-8 rounded-xl text-[14.5px] font-medium shadow hover:bg-[#324B7F] transition-colors">
             Take Another Test
          </button>

        </div>
      </div>
    </div>
  );
}
