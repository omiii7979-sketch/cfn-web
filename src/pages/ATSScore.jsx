import React from 'react';

export default function ATSScore({ onBack }) {
  return (
    <div className="w-full flex justify-center bg-[#FAFAFC] pb-24 pt-6 px-4">
      <div className="w-full xl:w-[1000px] lg:w-[900px] flex flex-col">
          
        <button onClick={onBack} className="self-end text-[#647087] hover:text-[#2D3852] mb-6 flex items-center gap-1 font-medium transition-colors">
            Back to Resumes 
        </button>

        <div className="bg-white rounded-[24px] p-10 shadow-[0_4px_30px_rgb(0,0,0,0.03)] border border-gray-50 w-full">
          
          <h1 className="text-[28px] font-medium text-[#2D3852] mb-1">ATS Score</h1>
          <p className="text-[#647087] text-[15px] mb-8">See how well your resume performs with recruiters</p>

          <div className="border border-gray-100 rounded-3xl p-8 mb-8 shadow-sm bg-[#FAFAFC]">
            <div className="flex justify-between items-start mb-4">
              <div>
                 <h2 className="text-[22px] font-medium text-[#2D3852] mb-1">Good start</h2>
                 <p className="text-[14px] text-[#8490A5]">Fix 3 issues to reach 85%+</p>
              </div>
              <button className="bg-[#415F9D] text-white py-2.5 px-6 rounded-xl text-[14px] font-medium shadow-sm hover:bg-[#324B7F] transition-colors">
                 Improve Now
              </button>
            </div>

            {/* Donut Chart */}
            <div className="flex justify-center mb-6 mt-4 relative w-[280px] h-[280px] mx-auto">
              {/* Base Track */}
              <div className="absolute inset-0 rounded-full border-[28px] border-[#F1F5F9]"></div>
              
              {/* Progress Arc - 68% */}
              <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <defs>
                  <linearGradient id="ats-score-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#A4B3FB" />
                    <stop offset="100%" stopColor="#EAD8FF" />
                  </linearGradient>
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r="36"
                  fill="transparent"
                  stroke="url(#ats-score-gradient)"
                  strokeWidth="14"
                  strokeDasharray="226" 
                  strokeDashoffset="72.3"
                  strokeLinecap="round"
                />
              </svg>
              
              <div className="flex flex-col items-center justify-center mt-2 absolute inset-0">
                <h2 className="text-[52px] font-semibold text-[#1F2937] leading-none tracking-tight">68%</h2>
              </div>
            </div>
          </div>

          {/* 3 cards at bottom */}
          <div className="flex gap-6 max-md:flex-col">
             
             {/* Green Card */}
             <div className="flex-1 bg-[#F0FDF4] border border-[#DCFCE7] rounded-xl p-5 shadow-sm">
                <h3 className="text-[#1F2937] font-semibold text-[15px] mb-2">Great</h3>
                <p className="text-[#4B5563] text-[13px] font-medium mb-1.5">Education Section Complete</p>
                <p className="text-[#16A34A] text-[12px] leading-relaxed">All key details are well structured and included</p>
             </div>

             {/* Orange Card */}
             <div className="flex-1 bg-[#FFFBEB] border border-[#FEF3C7] rounded-xl p-5 shadow-sm">
                <h3 className="text-[#1F2937] font-semibold text-[15px] mb-2">Strengths</h3>
                <p className="text-[#4B5563] text-[13px] font-medium mb-1.5">Add a projects section</p>
                <p className="text-[#D97706] text-[12px] leading-relaxed">Missing: data visualization, pivot tables, VLOOKUP</p>
             </div>

             {/* Pink Card */}
             <div className="flex-1 bg-[#FEF2F2] border border-[#FEE2E2] rounded-xl p-5 shadow-sm">
                <h3 className="text-[#1F2937] font-semibold text-[15px] mb-2">Critical Issues</h3>
                <p className="text-[#4B5563] text-[13px] font-medium mb-1.5">Add a projects section</p>
                <p className="text-[#DC2626] text-[12px] leading-relaxed">90% of shortlisted fresher resumes include at least 2 projects.</p>
             </div>

          </div>

        </div>
      </div>
    </div>
  );
}
