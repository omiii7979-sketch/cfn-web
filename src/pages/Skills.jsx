import React, { useState } from 'react';
import SkillTestActive from './SkillTestActive';
import SkillTestResult from './SkillTestResult';
import SoftSkillsFlow from './SoftSkillsFlow';

export default function Skills() {
  const [activeSegment, setActiveSegment] = useState('technical');
  const [activeView, setActiveView] = useState('list'); // 'list' | 'test' | 'result'

  if (activeView === 'test') {
    return <SkillTestActive onCancel={() => setActiveView('list')} onComplete={() => setActiveView('result')} />;
  }

  if (activeView === 'result') {
    return <SkillTestResult onBack={() => setActiveView('list')} />;
  }

  // The reusable top toggle switch
  const TabsComponent = (
    <div className="flex bg-[#F4F5F9] rounded-2xl p-1 mb-10 shadow-inner max-w-full">
       <button 
         className={`flex-1 py-3 text-[14px] font-medium rounded-[14px] transition-all ${activeSegment === 'technical' ? 'bg-[#415F9D] text-white shadow-sm' : 'text-[#647087] hover:text-[#2D3852]'}`}
         onClick={() => setActiveSegment('technical')}
       >
         Skill Test
       </button>
       <button 
         className={`flex-1 py-3 text-[14px] font-medium rounded-[14px] transition-all ${activeSegment === 'soft' ? 'bg-[#415F9D] text-white shadow-sm' : 'text-[#647087] hover:text-[#2D3852]'}`}
         onClick={() => setActiveSegment('soft')}
       >
         Soft Skills
       </button>
    </div>
  );

  if (activeSegment === 'soft') {
    return <SoftSkillsFlow TabsComponent={TabsComponent} />;
  }

  return (
    <div className="w-full flex justify-center bg-[#FAFAFC] pb-24 pt-10 px-4 min-h-screen relative z-0">
      <div className="w-full xl:w-[1000px] lg:w-[900px] flex flex-col">
        <div className="bg-white rounded-[24px] p-10 shadow-[0_4px_30px_rgb(0,0,0,0.03)] border border-gray-50 w-full relative">
          
          <h1 className="text-[28px] font-medium text-[#2D3852] mb-1">Skill Tests</h1>
          <p className="text-[#647087] text-[15px] mb-8">Validate your skills and earn verified badges</p>

          {TabsComponent}

          <div className="flex flex-col gap-5">
             
             {/* React.js Completed Card */}
             <div className="border border-gray-100 rounded-3xl p-6 shadow-[0_2px_15px_rgb(0,0,0,0.02)] bg-white hover:border-gray-200 transition-colors">
               <h3 className="text-[20px] font-medium text-[#2D3852] mb-1">React.js</h3>
               <p className="text-[14px] text-[#647087] mb-6">Completed · 20 Questions</p>
               
               <div className="w-full bg-gray-100 h-0.5 rounded-full mb-3 overflow-hidden relative">
                 <div className="bg-[#B4BBE1] h-full absolute left-0 top-0 rounded-full" style={{ width: '82%' }}></div>
               </div>
               <div className="flex justify-between items-center px-1">
                 <span className="text-[13px] text-[#2D3852]">Score</span>
                 <span className="text-[14px] text-[#647087]">82%</span>
               </div>
             </div>

             {/* MS Excel Card */}
             <div className="border border-gray-100 rounded-3xl p-6 shadow-[0_2px_15px_rgb(0,0,0,0.02)] bg-white hover:border-gray-200 transition-colors relative">
               <div className="flex justify-between items-start mb-1">
                 <h3 className="text-[20px] font-medium text-[#2D3852]">MS Excel</h3>
                 <span className="bg-[#DCFCE7] text-[#16A34A] text-[11px] px-3 py-1 rounded-full font-bold">New</span>
               </div>
               <p className="text-[14px] text-[#647087] mb-6">15 Questions · 20 min</p>
               
               <div className="flex justify-between items-end max-sm:flex-col max-sm:items-start max-sm:gap-4">
                  <p className="text-[14px] text-[#8490A5]">Formulas functions data handling</p>
                  <button onClick={() => setActiveView('test')} className="bg-[#415F9D] text-white py-2.5 px-8 rounded-xl text-[14px] font-medium shadow-sm hover:bg-[#324B7F] transition-colors">
                     Start Test
                  </button>
               </div>
             </div>

             {/* Aptitude Card */}
             <div className="border border-gray-100 rounded-3xl p-6 shadow-[0_2px_15px_rgb(0,0,0,0.02)] bg-white hover:border-gray-200 transition-colors relative">
               <div className="flex justify-between items-start mb-1">
                 <h3 className="text-[20px] font-medium text-[#2D3852]">Aptitude</h3>
                 <span className="bg-[#FCE7F3] text-[#DB2777] text-[11px] px-3 py-1 rounded-full font-bold">Popular</span>
               </div>
               <p className="text-[14px] text-[#647087] mb-6">15 Questions · 20 min</p>
               
               <div className="flex justify-between items-end max-sm:flex-col max-sm:items-start max-sm:gap-4">
                  <p className="text-[14px] text-[#8490A5]">Quantitative, logical reasoning</p>
                  <button onClick={() => setActiveView('test')} className="bg-[#415F9D] text-white py-2.5 px-8 rounded-xl text-[14px] font-medium shadow-sm hover:bg-[#324B7F] transition-colors">
                     Start Test
                  </button>
               </div>
             </div>

          </div>
        </div>
      </div>
    </div>
  );
}
