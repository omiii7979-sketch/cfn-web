import React from 'react';
import { FileText, Target, MessageSquare, LayoutDashboard } from 'lucide-react';

export default function JobReadinessSection({ onViewDetails }) {
  return (
    <section className="mb-12 mx-auto px-4 mt-12 bg-white">
      {/* Job Readiness Row */}
      <div className="flex items-center gap-12 max-md:flex-col mb-16">
        
        {/* Left: Donut Chart */}
        <div className="w-[300px] h-[300px] shrink-0 relative flex items-center justify-center">
          
          <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="score-gradient" x1="50%" y1="0%" x2="20%" y2="100%">
                <stop offset="0%" stopColor="#A5B4FA" />
                <stop offset="100%" stopColor="#F8D7F3" />
              </linearGradient>
            </defs>
            
            {/* Base Track */}
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="transparent"
              stroke="#F6F7F9"
              strokeWidth="16"
            />
            
            {/* Progress Arc - 70% */}
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="transparent"
              stroke="url(#score-gradient)"
              strokeWidth="16"
              strokeDasharray="238.76" /* 2 * Math.PI * 38 */
              strokeDashoffset="71.62" /* 30% of 238.76 */
              strokeLinecap="round"
            />
          </svg>
          
          <div className="flex flex-col items-center justify-center mt-2 absolute inset-0 transform translate-y-2">
            <h2 className="text-[54px] font-medium text-[#111827] leading-none mb-1">70%</h2>
            <p className="text-[#6B7280] text-[20px] font-medium">Overall</p>
          </div>
        </div>

        {/* Right: Content */}
        <div className="flex-1">
          <h3 className="text-[28px] font-medium text-[#2F3A56] mb-1">Job Readiness Score</h3>
          <p className="text-[#5B657A] mb-4 text-[16px] font-medium">
            You're on track — improve key areas to become job-ready faster
          </p>
          <p className="text-[#6B7280] text-[15px] mb-6 leading-relaxed">
            Your profile shows strong foundational skills, but some areas need improvement to 
            increase your chances of getting shortlisted and performing well in interviews.
          </p>

          <div className="flex gap-4 mb-6">
            {/* Recommendation Cards */}
            <div className="flex-1 bg-[#F5F6FC] py-5 px-3 rounded-2xl text-center flex flex-col items-center">
               <div className="mb-2 text-[#4F5B7D]">
                  <FileText className="w-5 h-5" strokeWidth={2} />
               </div>
              <h4 className="text-[14px] font-bold text-[#2F3A56] mb-1">Resume</h4>
              <p className="text-[11px] text-[#868EA5] leading-snug">Needs better ATS optimization<br/>and stronger impact</p>
            </div>
            <div className="flex-1 bg-[#F5F6FC] py-5 px-3 rounded-2xl text-center flex flex-col items-center">
               <div className="mb-2 text-[#4F5B7D]">
                  <FileText className="w-5 h-5" strokeWidth={2} />
               </div>
              <h4 className="text-[14px] font-bold text-[#2F3A56] mb-1">Resume</h4>
              <p className="text-[11px] text-[#868EA5] leading-snug">Needs better ATS optimization<br/>and stronger impact</p>
            </div>
            <div className="flex-1 bg-[#F5F6FC] py-5 px-3 rounded-2xl text-center flex flex-col items-center">
               <div className="mb-2 text-[#4F5B7D]">
                  <FileText className="w-5 h-5" strokeWidth={2} />
               </div>
              <h4 className="text-[14px] font-bold text-[#2F3A56] mb-1">Resume</h4>
              <p className="text-[11px] text-[#868EA5] leading-snug">Needs better ATS optimization<br/>and stronger impact</p>
            </div>
          </div>
          
          <button 
            className="bg-[#3C5898] text-white border-none px-8 py-3 rounded-xl text-[15px] font-medium cursor-pointer hover:bg-[#2F4A8A] transition-colors duration-200 shadow-sm"
            onClick={onViewDetails}
          >
            Boost My Score
          </button>
        </div>
      </div>
    </section>
  );
}
