import React, { useState } from 'react';
import { Briefcase, Clock } from 'lucide-react';
import InterviewSession from './InterviewSession';
import InterviewResult from './InterviewResult';

export default function Interviews() {
  const [activeSession, setActiveSession] = useState(null);
  const [sessionCompleted, setSessionCompleted] = useState(false);

  const handleStartSession = (card) => {
    setActiveSession(card);
    setSessionCompleted(false);
  };

  const handleCompleteSession = () => {
    setSessionCompleted(true);
  };

  const handleBackToInterviews = () => {
    setActiveSession(null);
    setSessionCompleted(false);
  };

  const interviewCards = [
    {
      title: "HR Interview",
      subtitle: "Communication & career goals",
      focusAreas: "Introduction, strengths, career goals",
      duration: "15-20 min",
      level: "Beginner"
    },
    {
      title: "Technical Interview",
      subtitle: "Role skills & problem solving",
      focusAreas: "Introduction, strengths, career goals",
      duration: "15-20 min",
      level: "Beginner"
    },
    {
      title: "Behavioral Interview",
      subtitle: "Experience & work behavior",
      focusAreas: "Introduction, strengths, career goals",
      duration: "15-20 min",
      level: "Beginner"
    }
  ];

  return (
    <div className="w-full flex-col items-center bg-white pb-20">
      
      {/* Conditionally show banner only on the default list view */}
      {!activeSession && (
        <div className="w-full bg-[#F4F6FB] pt-24 pb-20 text-center relative overflow-hidden">
            {/* Abstract background gradient */}
             <div className="absolute top-[-50px] left-1/2 -translate-x-1/2 w-[150%] h-[400px] bg-gradient-to-r from-[#D7E4FB] via-[#F3EDFB] to-[#FCEAF3] -z-0 blur-[80px] opacity-60"></div>
            
            <h1 className="text-[36px] font-semibold text-[#2D3852] mb-3 relative z-10 w-full text-center">Your Dream Job is Just a Click Away</h1>
            <p className="text-[#647087] text-[16px] relative z-10 w-full text-center">Rise to new career heights.</p>
        </div>
      )}

      {/* Main Content */}
      <div className={`mx-[auto] px-4 w-full flex justify-center bg-[#FAFAFC] ${!activeSession ? '-mt-10 relative z-20' : ''}`}>
        
        {activeSession ? (
          sessionCompleted ? (
            <InterviewResult onBack={handleBackToInterviews} />
          ) : (
            <InterviewSession 
              interview={activeSession} 
              onBack={handleBackToInterviews} 
              onComplete={handleCompleteSession} 
            />
          )
        ) : (
          <div className="w-full xl:w-[900px] lg:w-[800px] md:w-full sm:w-full bg-white rounded-[24px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col items-center bg-[#F8FAFC]">
            
            {/* Tabs Container */}
            <div className="flex bg-[#E2E8F0] rounded-[40px] p-2 mb-10 w-full shadow-inner">
              <button className="flex-1 flex justify-center items-center py-2.5 rounded-full text-[#647087] font-medium text-[15px] hover:bg-white/50 transition-colors">
                Upcoming <span className="ml-2 bg-white px-2 py-0.5 rounded-md text-xs font-bold shadow-sm">12</span>
              </button>
              <button className="flex-1 flex justify-center items-center py-2.5 rounded-full text-[#647087] font-medium text-[15px] hover:bg-white/50 transition-colors">
                Past Interview <span className="ml-2 bg-white px-2 py-0.5 rounded-md text-xs font-bold shadow-sm">12</span>
              </button>
              <button className="flex-1 bg-[#415F9D] text-white py-2.5 rounded-full text-[15px] font-medium shadow-md">
                Mock Test
              </button>
            </div>

            {/* Cards List */}
            <div className="flex flex-col gap-6 w-full">
              {interviewCards.map((card, index) => (
                <div 
                  key={index} 
                  onClick={() => handleStartSession(card)}
                  className="border border-gray-100 rounded-2xl p-6 shadow-[0_4px_25px_rgb(0,0,0,0.03)] flex flex-col relative hover:shadow-md hover:border-[#D7E4FB] transition-all bg-white cursor-pointer group"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-5">
                      <div className="w-[50px] h-[50px] rounded-xl bg-[#F8FAFC] flex items-center justify-center border border-gray-100 shrink-0 shadow-sm group-hover:bg-[#F2F6FF] transition-colors">
                        <Briefcase className="w-6 h-6 text-[#8490A5]" />
                      </div>
                      <div>
                        <h3 className="text-[18px] font-semibold text-[#2D3852] group-hover:text-[#415F9D] transition-colors">{card.title}</h3>
                        <p className="text-[13px] text-[#8490A5]">{card.subtitle}</p>
                      </div>
                    </div>
                    <span className="bg-[#E0F2FE] text-[#0ea5e9] px-3 py-1 rounded-full text-[12px] font-bold tracking-wide">
                      {card.level}
                    </span>
                  </div>

                  {/* Focus Areas */}
                  <div className="bg-[#F6F4FF] rounded-xl p-4 mb-5 border border-[#EEECFA]">
                    <h4 className="text-[14px] font-semibold text-[#2D3852] mb-1">Focus Areas</h4>
                    <p className="text-[13px] text-[#647087]">{card.focusAreas}</p>
                  </div>

                  {/* Card Footer */}
                  <div className="border-t border-gray-100 pt-4 flex justify-between items-center mt-auto">
                    <span className="text-[13px] text-[#8490A5]">Duration:</span>
                    <div className="flex items-center gap-1.5 text-[13px] text-[#647087] font-medium">
                      <Clock className="w-4 h-4" />
                      {card.duration}
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
