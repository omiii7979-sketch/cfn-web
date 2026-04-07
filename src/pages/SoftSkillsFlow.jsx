import React, { useState } from 'react';
import { PlayCircle, CheckCircle2, Circle, Sparkles, Navigation } from 'lucide-react';

/* Sub-components for 3 Donut Mini-Widgets */
const DonutStats = ({ value, label, percent, colorClasses, strokeColor }) => {
  const r = 32;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - percent / 100);
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[75px] h-[75px] mb-3">
         <div className="absolute inset-0 rounded-full border-[8px] border-gray-100"></div>
         <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r={r} fill="transparent" stroke={strokeColor} strokeWidth="9" strokeDasharray={circ} strokeDashoffset={dashOffset} strokeLinecap="round" />
         </svg>
         <div className="flex items-center justify-center absolute inset-0">
            <span className="text-[20px] font-semibold text-[#1F2937]">{value}</span>
         </div>
      </div>
      <span className="text-[13px] text-[#647087] font-medium">{label}</span>
    </div>
  );
}

/* 1. Dashboard View */
function SoftSkillsDashboard({ TabsComponent, onSelectModule }) {
  return (
    <div className="w-full flex flex-col items-center">
      {/* Absolute Gradient Background (behind everything) */}
      <div className="absolute top-0 left-0 w-full h-[450px] bg-gradient-to-br from-[#EBF3FF] via-[#F2F0FA] to-[#FAFAFC] -z-10"></div>
      
      <div className="text-center pt-16 pb-12">
        <h1 className="text-[34px] font-medium text-[#2D3852] mb-3">Your Dream Job is Just a Click Away</h1>
        <p className="text-[16px] text-[#647087]">Rise to new career heights.</p>
      </div>

      <div className="w-full xl:w-[1000px] lg:w-[900px] bg-white rounded-[24px] p-10 shadow-[0_4px_30px_rgb(0,0,0,0.03)] border border-gray-50 mb-20 relative">
        
        {/* Render the toggle Tabs from Skills.jsx */}
        <div className="mb-10">{TabsComponent}</div>

        <h2 className="text-[26px] font-medium text-[#2D3852] mb-1">Soft Skills</h2>
        <p className="text-[#647087] text-[15px] mb-12">Learn and practice essential workplace skills</p>

        {/* 3 Donut Stats */}
        <div className="flex justify-center gap-12 sm:gap-24 mb-16">
            <DonutStats value="3" label="Modules" percent={100} strokeColor="#415F9D" />
            <DonutStats value="420" label="XP Earned" percent={70} strokeColor="#415F9D" />
            <DonutStats value="5" label="Streak" percent={40} strokeColor="#415F9D" />
        </div>

        {/* Continue Learning */}
        <div className="mb-10">
           <p className="text-[14px] text-[#647087] mb-3">Continue Learning</p>
           <div 
             className="border border-gray-100 rounded-2xl p-5 shadow-[0_2px_15px_rgb(0,0,0,0.02)] bg-white cursor-pointer hover:border-[#415F9D] transition-colors"
             onClick={onSelectModule}
           >
              <h3 className="text-[17px] font-medium text-[#2D3852] mb-1">Communication Skills</h3>
              <p className="text-[13px] text-[#8490A5]">Lesson 3 of 5. Active Listening</p>
              
              <div className="w-full bg-gray-100 h-1.5 rounded-full mt-4 overflow-hidden relative">
                 <div className="bg-[#B4BBE1] h-full absolute left-0 top-0 rounded-full" style={{ width: '55%' }}></div>
              </div>
           </div>
        </div>

        {/* All Modules */}
        <div className="mb-4">
           <p className="text-[14px] text-[#647087] mb-3">All Modules</p>
           <div className="flex gap-5 max-md:flex-col">
              
              <div className="flex-1 border border-gray-100 rounded-2xl p-5 shadow-[0_2px_15px_rgb(0,0,0,0.02)] flex items-center gap-4 bg-white cursor-pointer hover:border-gray-200">
                 <div className="relative w-12 h-12 flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="transparent" stroke="#f3f4f6" strokeWidth="12" /><circle cx="50" cy="50" r="40" fill="transparent" stroke="#F59E0B" strokeWidth="12" strokeDasharray="251" strokeDashoffset="113" strokeLinecap="round" /></svg>
                    <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-[#1F2937]">55%</div>
                 </div>
                 <div>
                    <h4 className="text-[15px] font-medium text-[#2D3852]">Communication Skills</h4>
                    <p className="text-[12px] text-[#8490A5]">5 Lessons · 55% Completed</p>
                 </div>
              </div>

              <div className="flex-1 border border-gray-100 rounded-2xl p-5 shadow-[0_2px_15px_rgb(0,0,0,0.02)] flex items-center gap-4 bg-white cursor-pointer hover:border-gray-200">
                 <div className="relative w-12 h-12 flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="transparent" stroke="#16A34A" strokeWidth="12" strokeDasharray="251" strokeDashoffset="0" strokeLinecap="round" /></svg>
                    <div className="absolute inset-0 flex items-center justify-center text-[#16A34A]"><CheckCircle2 size={16} strokeWidth={3} /></div>
                 </div>
                 <div>
                    <h4 className="text-[15px] font-medium text-[#2D3852]">Interview Confidence</h4>
                    <p className="text-[12px] text-[#8490A5]">4 Lessons · Completed</p>
                 </div>
              </div>

              <div className="flex-1 border border-gray-100 rounded-2xl p-5 shadow-[0_2px_15px_rgb(0,0,0,0.02)] flex items-center gap-4 bg-white cursor-pointer hover:border-gray-200">
                 <div className="relative w-12 h-12 flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="transparent" stroke="#f3f4f6" strokeWidth="12" /><circle cx="50" cy="50" r="40" fill="transparent" stroke="#EF4444" strokeWidth="12" strokeDasharray="251" strokeDashoffset="175" strokeLinecap="round" /></svg>
                    <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-[#1F2937]">30%</div>
                 </div>
                 <div>
                    <h4 className="text-[15px] font-medium text-[#2D3852]">Time Management</h4>
                    <p className="text-[12px] text-[#8490A5]">4 Lessons · 30% Completed</p>
                 </div>
              </div>

           </div>
        </div>

      </div>
    </div>
  )
}

/* 2. Module View */
function SoftSkillsModule({ onBack, onStart }) {
  return (
    <div className="w-full flex justify-center bg-[#FAFAFC] pb-24 pt-6 px-4">
       <div className="w-full xl:w-[900px] lg:w-[800px] flex flex-col items-center">
         <div className="bg-white rounded-[24px] p-10 shadow-sm border border-gray-50 w-full relative">
           
           <div className="w-full bg-[#f1f3f9] h-1.5 rounded-full mb-8 overflow-hidden">
               <div className="bg-[#B4BBE1] h-full rounded-full" style={{width: '60%'}}></div>
           </div>

           <h1 className="text-[28px] font-medium text-[#2D3852] mb-1">Communication Skills</h1>
           <p className="text-[#647087] text-[15px] mb-10">5 Lessons · ~25 min · 120 XP</p>

           <div className="flex flex-col gap-4 mb-10">
              
              <div className="bg-[#E6F4EA] rounded-2xl p-5 flex items-center gap-4 border border-[#CEEAD6]">
                 <div className="bg-[#34A853] text-white rounded-full p-1"><CheckCircle2 size={16} /></div>
                 <div><h4 className="text-[#2D3852] font-medium text-[15px]">Calculating planetary positions</h4><p className="text-[#647087] text-[13px]">4 min · Completed</p></div>
              </div>

              <div className="bg-[#E6F4EA] rounded-2xl p-5 flex items-center gap-4 border border-[#CEEAD6]">
                 <div className="bg-[#34A853] text-white rounded-full p-1"><CheckCircle2 size={16} /></div>
                 <div><h4 className="text-[#2D3852] font-medium text-[15px]">Calculating planetary positions</h4><p className="text-[#647087] text-[13px]">4 min · Completed</p></div>
              </div>

              <div className="bg-white rounded-2xl p-5 flex items-center gap-4 border border-gray-100 shadow-sm">
                 <PlayCircle className="text-[#415F9D]" size={24} />
                 <div><h4 className="text-[#2D3852] font-medium text-[15px]">Active Listening</h4><p className="text-[#647087] text-[13px]">5 min · Up next</p></div>
              </div>

              <div className="bg-[#FAFAFC] rounded-2xl p-5 flex items-center gap-4 border border-gray-100">
                 <Circle className="text-[#A0ABC0]" size={22} />
                 <div><h4 className="text-[#A0ABC0] font-medium text-[15px]">Email & professional writing</h4><p className="text-[#A0ABC0] text-[13px]">Locked</p></div>
              </div>

              <div className="bg-[#FAFAFC] rounded-2xl p-5 flex items-center gap-4 border border-gray-100">
                 <Circle className="text-[#A0ABC0]" size={22} />
                 <div><h4 className="text-[#A0ABC0] font-medium text-[15px]">Module quiz & certificate</h4><p className="text-[#A0ABC0] text-[13px]">Complete 4 lessons to unlock</p></div>
              </div>

           </div>

           <div className="flex justify-end border-t border-gray-50 pt-8 mt-4">
              <button onClick={onStart} className="bg-[#415F9D] text-white py-3 px-12 rounded-xl text-[14px] font-medium shadow-sm hover:bg-[#324B7F] transition-colors">Start Lesson</button>
           </div>
         </div>
       </div>
    </div>
  )
}

/* 3. Active Lesson View */
function SoftSkillsLesson({ onBack, onNext }) {
  return (
    <div className="w-full flex justify-center bg-[#FAFAFC] pb-24 pt-6 px-4">
       <div className="w-full xl:w-[900px] lg:w-[800px] flex flex-col items-center">
         <div className="bg-white rounded-[24px] p-10 shadow-sm border border-gray-50 w-full relative">
           
           <div className="w-full bg-[#f1f3f9] h-1.5 rounded-full mb-8 overflow-hidden">
               <div className="bg-[#B4BBE1] h-full rounded-full" style={{width: '75%'}}></div>
           </div>

           <h1 className="text-[28px] font-medium text-[#2D3852] mb-1">Active Listening</h1>
           <p className="text-[#647087] text-[15px] mb-8">Communication Skills</p>
           
           {/* Video box */}
           <div className="w-full aspect-video bg-[#EEF2FC] rounded-2xl flex items-center justify-center mb-6 cursor-pointer hover:bg-[#E6ECF8] transition-colors"> 
             <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm">
                <PlayCircle className="text-[#415F9D] ml-1" size={28} />
             </div>
           </div>

           {/* AI Box */}
           <div className="bg-[#F1F8FF] rounded-xl p-5 border border-[#E1EFFF] mb-6 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[#415F9D] font-medium text-[14px]">
                 <Sparkles size={16} /> What is active listening?
              </div>
              <p className="text-[#647087] text-[13.5px] leading-relaxed">
                 Active listening is the ability to fully focus, understand, and respond thoughtfully by paying attention to words, intent, and emotions.
              </p>
           </div>

           {/* Levels Box */}
           <div className="border border-gray-100 rounded-2xl p-6 shadow-sm mb-10 bg-white">
             <h3 className="text-[14px] text-[#2D3852] font-medium mb-4">The 3 Levels of Listening</h3>
             <div className="flex gap-4 max-sm:flex-col">
                <div className="flex-1 bg-[#FAFAFC] rounded-xl p-5 flex flex-col items-center text-center border border-transparent hover:border-[#415F9D] transition-colors">
                   <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-[#2D3852] mb-3 shadow-sm">1</div>
                   <h4 className="text-[#2D3852] font-medium text-[14px] mb-1">Internal</h4>
                   <p className="text-[#8490A5] text-[12px] leading-snug">Focused on your own thoughts</p>
                </div>
                <div className="flex-1 bg-[#FAFAFC] rounded-xl p-5 flex flex-col items-center text-center border border-transparent hover:border-[#415F9D] transition-colors">
                   <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-[#2D3852] mb-3 shadow-sm">2</div>
                   <h4 className="text-[#2D3852] font-medium text-[14px] mb-1">Focused</h4>
                   <p className="text-[#8490A5] text-[12px] leading-snug">Paying attention to what is said</p>
                </div>
                <div className="flex-1 bg-[#FAFAFC] rounded-xl p-5 flex flex-col items-center text-center border border-transparent hover:border-[#415F9D] transition-colors">
                   <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-bold text-[#2D3852] mb-3 shadow-sm">3</div>
                   <h4 className="text-[#2D3852] font-medium text-[14px] mb-1">Global</h4>
                   <p className="text-[#8490A5] text-[12px] leading-snug">Reading tone, emotion, the unsaid</p>
                </div>
             </div>
           </div>

           <div className="flex justify-end border-t border-gray-50 pt-8 mt-4">
              <button onClick={onNext} className="bg-[#415F9D] text-white py-3 px-14 rounded-xl text-[14px] font-medium shadow-sm hover:bg-[#324B7F] transition-colors">Next</button>
           </div>
         </div>
       </div>
    </div>
  )
}

/* 4. Quiz View */
function SoftSkillsQuiz({ onBack, onComplete }) {
  const [selected, setSelected] = useState("Jump straight in to show confidence");
  const options = [
    "Jump straight in to show confidence",
    "Pause briefly and confirm understanding",
    "Ask for the question to be repeated",
    "Write notes before answering"
  ];

  return (
    <div className="w-full flex justify-center bg-[#FAFAFC] pb-24 pt-6 px-4">
       <div className="w-full xl:w-[900px] lg:w-[800px] flex flex-col items-center">
         <div className="bg-white rounded-[24px] p-10 shadow-sm border border-gray-50 w-full relative">
           
           <div className="w-full bg-[#f1f3f9] h-1.5 rounded-full mb-8 overflow-hidden">
               <div className="bg-[#B4BBE1] h-full rounded-full" style={{width: '90%'}}></div>
           </div>

           <h1 className="text-[28px] font-medium text-[#2D3852] mb-1">Question 3 of 3</h1>
           <p className="text-[#647087] text-[15px] mb-8">Practice quiz · Active listening</p>

           <div className="border border-gray-100 rounded-2xl p-8 bg-white shadow-sm mb-10">
              <h3 className="text-[16px] font-medium text-[#2D3852] mb-6 leading-relaxed">
                 Your interviewer finishes a long question. The best first action is to
              </h3>
              
              <div className="flex flex-col gap-4">
                 {options.map((opt) => {
                    const isSelected = selected === opt;
                    return (
                      <div 
                        key={opt}
                        onClick={() => setSelected(opt)}
                        className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${isSelected ? 'bg-[#F0FDF4] border-[#DCFCE7]' : 'bg-white border-gray-100 hover:bg-gray-50'}`}
                      >
                        {isSelected ? <CheckCircle2 className="text-[#16A34A]" size={20} /> : <Circle className="text-gray-300" size={20} />}
                        <span className={`text-[14.5px] ${isSelected ? 'text-[#16A34A] font-medium' : 'text-[#647087]'}`}>{opt}</span>
                      </div>
                    )
                 })}
              </div>
           </div>

           <div className="flex justify-end border-t border-gray-50 pt-8">
              <button onClick={onComplete} className="bg-[#415F9D] text-white py-3 px-14 rounded-xl text-[14px] font-medium shadow-sm hover:bg-[#324B7F] transition-colors">
                 View Results
              </button>
           </div>
         </div>
       </div>
    </div>
  )
}

/* 5. Result View */
function SoftSkillsResult({ onBack }) {
  return (
    <div className="w-full flex justify-center bg-[#FAFAFC] pb-24 pt-6 px-4 min-h-screen">
      <div className="w-full xl:w-[900px] lg:w-[800px] flex flex-col items-center">
        
        <div className="bg-white rounded-[24px] p-12 shadow-[0_4px_30px_rgb(0,0,0,0.03)] border border-gray-50 w-full flex flex-col items-center relative">
          
          <div className="flex justify-center mb-8 mt-4 relative w-[240px] h-[240px]">
            <div className="absolute inset-0 rounded-full border-[20px] border-[#f6f7fa]"></div>
            <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="soft-score-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A4B3FB" />
                  <stop offset="100%" stopColor="#FDE4F2" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="url(#soft-score-gradient)" strokeWidth="20" strokeLinecap="round" />
            </svg>
            <div className="flex flex-col items-center justify-center mt-2 absolute inset-0">
              <h2 className="text-[48px] font-semibold text-[#1F2937] leading-none tracking-tight">3/3</h2>
            </div>
          </div>

          <h1 className="text-[28px] font-medium text-[#2D3852] mb-2">Lesson complete!</h1>
          <p className="text-[15px] text-[#647087] mb-10">You aced the active listening quiz, XP added to your profile.</p>

          <div className="flex gap-4 w-full max-sm:flex-col mb-10">
             <div className="flex-1 bg-[#FAFAFC] rounded-xl p-5 flex flex-col items-center text-center">
                <span className="text-[18px] font-semibold text-[#2D3852] mb-0.5">+25</span>
                <span className="text-[13px] text-[#8490A5]">XP earned</span>
             </div>
             <div className="flex-1 bg-[#FAFAFC] rounded-xl p-5 flex flex-col items-center text-center">
                <span className="text-[18px] font-semibold text-[#2D3852] mb-0.5">3/3</span>
                <span className="text-[13px] text-[#8490A5]">Score</span>
             </div>
             <div className="flex-1 bg-[#FAFAFC] rounded-xl p-5 flex flex-col items-center text-center">
                <span className="text-[18px] font-semibold text-[#2D3852] mb-0.5">6</span>
                <span className="text-[13px] text-[#8490A5]">Streak</span>
             </div>
          </div>

          <div className="w-full border border-gray-100 rounded-2xl p-6 shadow-[0_2px_15px_rgb(0,0,0,0.02)] bg-[#FAFAFC]">
            <h3 className="text-[14px] font-medium text-[#2D3852] mb-2">Key takeaway</h3>
            <p className="text-[13px] text-[#647087]">Level 3 listening is about tone and emotion — not just words. Pause before answering in your next mock interview.</p>
          </div>

          <button onClick={onBack} className="mt-12 bg-[#415F9D] text-white py-3.5 px-10 rounded-xl text-[14px] font-medium shadow hover:bg-[#324B7F] transition-colors w-full sm:w-auto">
             Back to Dashboard
          </button>

        </div>
      </div>
    </div>
  );
}

/* Master Flow Controller */
export default function SoftSkillsFlow({ TabsComponent }) {
  const [view, setView] = useState('dashboard');

  if (view === 'module') return <SoftSkillsModule onBack={() => setView('dashboard')} onStart={() => setView('lesson')} />;
  if (view === 'lesson') return <SoftSkillsLesson onBack={() => setView('module')} onNext={() => setView('quiz')} />;
  if (view === 'quiz') return <SoftSkillsQuiz onBack={() => setView('lesson')} onComplete={() => setView('result')} />;
  if (view === 'result') return <SoftSkillsResult onBack={() => setView('dashboard')} />;
  
  return <SoftSkillsDashboard TabsComponent={TabsComponent} onSelectModule={() => setView('module')} />;
}
