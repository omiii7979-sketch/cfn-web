import React, { useState } from 'react';
import NewResumeBuilder from './NewResumeBuilder';
import ATSScore from './ATSScore';

export default function Resumes() {
  const [activeView, setActiveView] = useState('list'); // 'list', 'builder', 'ats_score'

  const resumeList = [
    {
      title: "Data Analyst Resume",
      subtitle: "Classic blue template",
      primary: true,
      score: 24,
      scoreColor: "bg-[#EF4444]",
      textColor: "text-[#EF4444]",
      tags: ["Personal", "Education", "Skills", "Projects"]
    },
    {
      title: "Data Analyst Resume",
      subtitle: "Classic blue template",
      primary: true,
      score: 50,
      scoreColor: "bg-[#F59E0B]",
      textColor: "text-[#F59E0B]",
      tags: ["Personal", "Education", "Skills", "Projects"]
    },
    {
      title: "Business Analyst Resu...",
      subtitle: "Modern split template",
      primary: true,
      score: 90,
      scoreColor: "bg-[#22C55E]",
      textColor: "text-[#22C55E]",
      tags: ["Personal", "Education", "Skills", "Projects"]
    }
  ];

  const templates = [1, 2, 3, 4, 5, 6];

  if (activeView === 'builder') {
    return <NewResumeBuilder onCancel={() => setActiveView('list')} onComplete={() => setActiveView('ats_score')} />;
  }

  if (activeView === 'ats_score') {
    return <ATSScore onBack={() => setActiveView('list')} />;
  }

  return (
    <div className="w-full flex justify-center bg-white pb-20 pt-10 px-4">
      <div className="w-full xl:w-[1200px] lg:w-[1000px] flex flex-col items-center">
        
        {/* Main Background Container */}
        <div className="w-full bg-[#F4F5F9] rounded-[30px] p-8 relative shadow-sm">
          
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-[28px] font-medium text-[#2D3852] mb-1">My Resumes</h1>
              <p className="text-[#647087] text-[15px]">Manage and track your resume performance</p>
            </div>
            <button onClick={() => setActiveView('builder')} className="bg-[#415F9D] text-white py-2.5 px-6 rounded-xl text-[14px] font-medium shadow-sm hover:bg-[#324B7F] transition-colors">
              New Resume
            </button>
          </div>

          <div className="flex gap-6 max-lg:flex-col">
            
            {/* Left Column: Resumes */}
            <div className="w-[360px] max-lg:w-full flex-shrink-0 flex flex-col gap-5">
              {resumeList.map((resume, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-6 shadow-[0_2px_15px_rgb(0,0,0,0.02)] border border-gray-100 flex flex-col">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-medium text-[#2D3852] text-[17px]">{resume.title}</h3>
                    {resume.primary && (
                      <span className="bg-[#E0F2FE] text-[#0ea5e9] text-[11px] font-medium px-2.5 py-1 rounded-full">Primary</span>
                    )}
                  </div>
                  <p className="text-[13px] text-[#647087] mb-6">{resume.subtitle}</p>

                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[13px] text-[#8490A5]">ATS score</span>
                    <span className={`text-[13px] font-medium ${resume.textColor}`}>{resume.score}%</span>
                  </div>
                  
                  <div className="w-full bg-gray-100 h-1 rounded-full mb-6 overflow-hidden">
                    <div className={`${resume.scoreColor} h-full rounded-full`} style={{ width: `${resume.score}%` }}></div>
                  </div>

                  <div className="flex gap-2 flex-wrap mb-6">
                    {resume.tags.map(tag => (
                      <span key={tag} className="bg-[#F8FAFC] text-[#647087] text-[12px] px-3 py-1.5 rounded-lg border border-gray-100">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="w-full bg-[#415F9D] text-white py-3 rounded-xl text-[14px] font-medium hover:bg-[#324B7F] transition-colors shadow-sm">
                    Upgrade ATS Score
                  </button>
                </div>
              ))}
            </div>

            {/* Right Column: Templates */}
            <div className="flex-1 bg-white rounded-[24px] p-8 shadow-[0_2px_15px_rgb(0,0,0,0.02)] border border-gray-100 flex flex-col">
              <h2 className="text-[20px] font-medium text-[#2D3852] mb-1">Choose template</h2>
              <p className="text-[#647087] text-[14px] mb-8">Pick a style to get started.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map(id => (
                  <div key={id} className="flex flex-col items-center">
                    <div onClick={() => setActiveView('builder')} className="w-full aspect-[1/1.3] bg-white rounded-xl border border-gray-100 shadow-[0_4px_15px_rgb(0,0,0,0.03)] mb-4 hover:border-[#415F9D] transition-colors cursor-pointer overflow-hidden p-3 relative group">
                      
                      {/* Active state hover overlay */}
                      <div className="absolute inset-0 bg-[#415F9D]/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none"></div>

                      {/* Fake Resume Preview */}
                      <div className="flex gap-2 mb-3 items-center">
                        <div className="w-6 h-6 bg-yellow-400 rounded-full flex-shrink-0 flex items-center justify-center overflow-hidden">
                          <div className="w-4 h-4 bg-gray-800 rounded-full mt-2"></div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="w-16 h-1.5 bg-gray-700 rounded-sm"></div>
                          <div className="w-12 h-1 bg-gray-400 rounded-sm"></div>
                        </div>
                      </div>

                      {/* text lines left/right grid mock */}
                      <div className="flex gap-2">
                        <div className="w-2/3 flex flex-col gap-1">
                          <div className="w-10 h-1 bg-gray-700 rounded-sm mb-1 mt-1"></div>
                          <div className="w-full h-[1.5px] bg-gray-300"></div>
                          <div className="w-full h-[1.5px] bg-gray-300"></div>
                          <div className="w-full h-[1.5px] bg-gray-300"></div>
                          <div className="w-4/5 h-[1.5px] bg-gray-300"></div>

                          <div className="w-10 h-1 bg-gray-700 rounded-sm mb-1 mt-2"></div>
                          <div className="w-full h-[1.5px] bg-gray-300"></div>
                          <div className="w-full h-[1.5px] bg-gray-300"></div>
                          <div className="w-4/5 h-[1.5px] bg-gray-300"></div>
                        </div>

                        <div className="w-1/3 flex flex-col gap-1 pl-2 border-l border-gray-100">
                          <div className="w-8 h-1 bg-gray-700 rounded-sm mb-1 mt-1"></div>
                          <div className="w-full h-[1.5px] bg-gray-300"></div>
                          <div className="w-4/5 h-[1.5px] bg-gray-300"></div>

                          <div className="w-8 h-1 bg-gray-700 rounded-sm mb-1 mt-2"></div>
                          <div className="flex gap-0.5"><div className="w-1 h-1 bg-yellow-400 rounded-full"></div><div className="w-1 h-1 bg-yellow-400 rounded-full"></div></div>
                          
                          <div className="w-8 h-1 bg-gray-700 rounded-sm mb-1 mt-2"></div>
                          <div className="flex gap-0.5"><div className="w-1 h-1 bg-yellow-400 rounded-full"></div></div>
                        </div>
                      </div>
                    </div>
                    <span className="text-[13px] text-[#2D3852] font-medium">Clean and simple tem...</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 self-end">
                 <button onClick={() => setActiveView('builder')} className="bg-[#415F9D] text-white py-3 px-8 rounded-xl text-[14px] font-medium shadow-sm hover:bg-[#324B7F] transition-colors">
                   New Resume
                 </button>
              </div>
            </div>

          </div>
          
          {/* Pro Tip */}
          <div className="w-full mt-6 bg-[#EBF3FF] rounded-xl p-5 border border-[#D7E4FB]">
             <h4 className="text-[#415F9D] font-medium text-[14px] mb-1">Pro Tip:</h4>
             <p className="text-[#647087] text-[13px] leading-relaxed">
               Tailor each resume to a specific role type. A Data Analyst resume should emphasize SQL and dashboards; a Business Analyst resume should highlight communication and stakeholder work.
             </p>
          </div>

        </div>
      </div>
    </div>
  );
}
