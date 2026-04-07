import React, { useState } from 'react';
import { Sparkles, X, ChevronRight, ChevronLeft, Edit2 } from 'lucide-react';

export default function NewResumeBuilder({ onCancel, onComplete }) {
  const [step, setStep] = useState(1);
  const totalSteps = 5;
  const progress = (step / totalSteps) * 100;

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
  };
  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const InputField = ({ label, placeholder, optional = false }) => (
    <div className="mb-5">
      <label className="block text-[14px] font-medium text-[#2D3852] mb-2">
        {label} {optional && <span className="text-[#8490A5] font-normal">(optional)</span>}
      </label>
      <input 
        type="text" 
        className="w-full bg-[#f6f7fa] text-[#2D3852] placeholder-[#A0ABC0] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#B4BBE1] transition-all text-[14px]"
        placeholder={placeholder}
      />
    </div>
  );

  const AISuggestionBox = ({ text }) => (
    <div className="w-full mt-2 bg-[#F1F8FF] rounded-xl p-4 border border-[#E1EFFF] flex flex-col gap-1">
      <div className="flex items-center gap-1.5 text-[#3b82f6] text-[13px] font-semibold">
        <Sparkles size={14} /> AI suggestions
      </div>
      <p className="text-[#647087] text-[12.5px] ml-5">{text}</p>
    </div>
  );

  const Step1 = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <h1 className="text-[26px] font-medium text-[#2D3852] mb-1">Personal Information</h1>
      <p className="text-[#647087] text-[14px] mb-8">Let's get your details sorted first</p>
      
      <InputField label="Name" placeholder="Enter your full name" />
      <InputField label="Job title" placeholder="Enter your Job title" />
      <InputField label="Email" placeholder="Enter your Email" />
      <InputField label="Phone" placeholder="Enter your Phone" />
      
      <div className="flex gap-5 max-sm:flex-col">
        <div className="flex-1"><InputField label="City" placeholder="Enter your City" /></div>
        <div className="flex-1"><InputField label="PIN code" placeholder="Enter your PIN code" optional /></div>
      </div>
      
      <InputField label="LinkedIn URL" placeholder="Enter your LinkedIn URL" optional />
      <InputField label="Portfolio / GitHub" placeholder="Enter your Portfolio URL" optional />
      
      <AISuggestionBox text='Your headline is generic, try "Data Analyst fresher with 2+ Excel projects"' />
    </div>
  );

  const Step2 = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <h1 className="text-[26px] font-medium text-[#2D3852] mb-1">Education</h1>
      <p className="text-[#647087] text-[14px] mb-8">Your learning path and qualifications</p>
      
      <InputField label="Degree / Qualification" placeholder="Enter your qualification" />
      <InputField label="Specialisation" placeholder="Enter your Specialisation" />
      <InputField label="University" placeholder="Enter your University" />
      
      <div className="flex gap-5 max-sm:flex-col mb-5">
        <div className="flex-1">
          <label className="block text-[14px] font-medium text-[#2D3852] mb-2">Duration</label>
          <div className="flex gap-3">
             <input type="text" className="w-1/2 bg-[#f6f7fa] placeholder-[#A0ABC0] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#B4BBE1] text-[14px]" placeholder="Start year" />
             <input type="text" className="w-1/2 bg-[#f6f7fa] placeholder-[#A0ABC0] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#B4BBE1] text-[14px]" placeholder="End year" />
          </div>
        </div>
      </div>
      
      <InputField label="Result" placeholder="e.g. 8.5 CGPA" />

      <h2 className="text-[18px] font-medium text-[#2D3852] mt-8 mb-4">Higher Secondary</h2>
      <InputField label="Board" placeholder="Enter your Board" />
      <InputField label="Institution" placeholder="Enter your Institution" />
      <InputField label="Year of Passing" placeholder="e.g. 2018" />
      <InputField label="Result" placeholder="e.g. 90%" />

      <AISuggestionBox text='Your headline is generic, try "Data Analyst fresher with 2+ Excel projects"' />
    </div>
  );

  const Step3 = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <h1 className="text-[26px] font-medium text-[#2D3852] mb-1">Core Competencies</h1>
      <p className="text-[#647087] text-[14px] mb-8">Add skills that reflect your experience</p>
      
      <div className="mb-6">
        <label className="block text-[14px] font-medium text-[#2D3852] mb-3">Technical skills</label>
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="bg-[#DCFCE7] text-[#16A34A] text-[12px] px-3 py-1.5 rounded-lg font-medium">User Research</span>
          <span className="bg-[#DCFCE7] text-[#16A34A] text-[12px] px-3 py-1.5 rounded-lg font-medium">Wireframing</span>
          <span className="bg-[#F1F5F9] text-[#647087] text-[12px] px-3 py-1.5 rounded-lg font-medium">Prototyping</span>
          <span className="bg-[#DCFCE7] text-[#16A34A] text-[12px] px-3 py-1.5 rounded-lg font-medium">Interaction Design</span>
          <span className="bg-[#F1F5F9] text-[#647087] text-[12px] px-3 py-1.5 rounded-lg font-medium">Visual Design</span>
          <span className="bg-[#DCFCE7] text-[#16A34A] text-[12px] px-3 py-1.5 rounded-lg font-medium">Usability Testing</span>
        </div>
        <input type="text" className="w-full bg-[#f6f7fa] placeholder-[#A0ABC0] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#B4BBE1] text-[14px]" placeholder="Type to add more skills" />
      </div>

      <div className="mb-6 mt-8">
        <label className="block text-[14px] font-medium text-[#2D3852] mb-3">Core Strengths</label>
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="bg-[#DCFCE7] text-[#16A34A] text-[12px] px-3 py-1.5 rounded-lg font-medium">Communication</span>
          <span className="bg-[#DCFCE7] text-[#16A34A] text-[12px] px-3 py-1.5 rounded-lg font-medium">Team Collaboration</span>
          <span className="bg-[#F1F5F9] text-[#647087] text-[12px] px-3 py-1.5 rounded-lg font-medium">Adaptability</span>
          <span className="bg-[#DCFCE7] text-[#16A34A] text-[12px] px-3 py-1.5 rounded-lg font-medium">Problem Solving</span>
          <span className="bg-[#F1F5F9] text-[#647087] text-[12px] px-3 py-1.5 rounded-lg font-medium">Time Management</span>
        </div>
        <input type="text" className="w-full bg-[#f6f7fa] placeholder-[#A0ABC0] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#B4BBE1] text-[14px]" placeholder="Type to add more skills" />
      </div>

      <div className="mb-6 mt-8">
        <InputField label="Languages Known" placeholder="e.g. English, Spanish" />
      </div>

      <AISuggestionBox text='Your headline is generic, try "Data Analyst fresher with 2+ Excel projects"' />
    </div>
  );

  const Step4 = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <h1 className="text-[26px] font-medium text-[#2D3852] mb-1">Project Details</h1>
      <p className="text-[#647087] text-[14px] mb-8">Include projects that reflect your expertise</p>
      
      <InputField label="Project Title" placeholder="Enter a clear name of your project" />
      <InputField label="Project Type" placeholder="Enter your category of your project" />
      
      <div className="mb-5">
        <label className="block text-[14px] font-medium text-[#2D3852] mb-2">Description</label>
        <textarea 
          className="w-full bg-[#f6f7fa] text-[#2D3852] placeholder-[#A0ABC0] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#B4BBE1] transition-all text-[14px] h-24 resize-none"
          placeholder="e.g. Developed a dashboard to track sales performance, improving reporting efficiency by 30%"
        />
      </div>

      <InputField label="Tools / Technologies Used" placeholder="e.g. Excel, Python, SQL, Tableau" />
      
      <div className="flex gap-5 max-sm:flex-col">
        <div className="flex-1"><InputField label="Duration" placeholder="e.g. 3 months" /></div>
        <div className="flex-1"><InputField label="Year" placeholder="e.g. 2024" /></div>
      </div>

      <InputField label="Project Link" placeholder="e.g. GitHub, Live Demo, Portfolio" />
    </div>
  );

  const Step5 = () => (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300">
      <h1 className="text-[26px] font-medium text-[#2D3852] mb-1">Professional Summary</h1>
      <p className="text-[#647087] text-[14px] mb-8">AI will help you build a clear and effective introduction</p>
      
      <div className="mb-8">
        <label className="block text-[14px] font-medium text-[#2D3852] mb-3">Tone</label>
        <div className="flex rounded-xl overflow-hidden border border-gray-200">
          <button className="flex-1 py-3 text-[14px] font-medium bg-[#415F9D] text-white">Professional</button>
          <button className="flex-1 py-3 text-[14px] font-medium bg-white text-[#647087] hover:bg-gray-50 border-x border-gray-200">Confident</button>
          <button className="flex-1 py-3 text-[14px] font-medium bg-white text-[#647087] hover:bg-gray-50">Storytelling</button>
        </div>
      </div>

      <div className="mb-8 relative border border-gray-200 rounded-xl p-5 bg-white">
        <p className="text-[13.5px] text-[#2D3852] mb-3">First thing recruiters read — make it count. Write 50-80 words.</p>
        <textarea 
          className="w-full text-[#647087] text-[13.5px] leading-relaxed focus:outline-none resize-none h-24"
          defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
        />
        <div className="flex justify-between items-center text-[12px] text-[#647087] mt-3 mb-2">
           <span><strong className="text-[#2D3852]">42/ 80</strong> words <span className="mx-2">—</span> Looking good — a few more keywords would push it to Great</span>
           <span>67%</span>
        </div>
        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
           <div className="bg-[#415F9D] h-full rounded-full" style={{width: '67%'}}></div>
        </div>
      </div>

      <div className="border border-gray-200 rounded-xl p-5 bg-white mb-8">
        <h4 className="text-[14px] font-medium text-[#2D3852] mb-3">Keyword analysis</h4>
        <p className="text-[13px] text-[#647087] mb-3">Keywords recruiters scan for in analyst roles:</p>
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="bg-[#DCFCE7] text-[#16A34A] text-[11px] px-2.5 py-1 rounded-md font-medium">Data Analyst</span>
          <span className="bg-[#DCFCE7] text-[#16A34A] text-[11px] px-2.5 py-1 rounded-md font-medium">Excel</span>
          <span className="bg-[#F1F5F9] text-[#647087] text-[11px] px-2.5 py-1 rounded-md font-medium">SQL</span>
          <span className="bg-[#DCFCE7] text-[#16A34A] text-[11px] px-2.5 py-1 rounded-md font-medium">Pivot Tables</span>
          <span className="bg-[#F1F5F9] text-[#647087] text-[11px] px-2.5 py-1 rounded-md font-medium">Dashboard</span>
          <span className="bg-[#DCFCE7] text-[#16A34A] text-[11px] px-2.5 py-1 rounded-md font-medium">Reporting</span>
        </div>
        <div className="bg-[#F1F8FF] text-[#3B82F6] text-[12px] px-4 py-2.5 rounded-lg border border-[#E1EFFF] cursor-pointer hover:bg-[#E1EFFF] transition-colors">
          Add "Power BI" to improve ATS match for analyst roles
        </div>
      </div>

      <div className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="text-[#2D3852]" size={16} />
          <h4 className="text-[15px] font-medium text-[#2D3852]">AI rewrites — pick one to use</h4>
        </div>
        
        {/* Rewrite Cards */}
        {[
          { role: "Data Analyst Roles", score: "82%", optimal: true },
          { role: "Business Analyst roles", score: "76%", optimal: false },
          { role: "Finance / Accounting roles", score: "71%", optimal: false }
        ].map((item, idx) => (
          <div key={idx} className="border border-gray-200 rounded-2xl p-5 bg-white mb-4 shadow-sm hover:border-gray-300 transition-colors">
            <div className="flex justify-between items-center mb-3">
              <h5 className="font-medium text-[#2D3852] text-[14px]">For {item.role}</h5>
              <div className="flex items-center gap-3">
                <span className="text-[12px] text-[#647087]">ATS: {item.score}</span>
                {item.optimal && <span className="bg-[#DCFCE7] text-[#16A34A] text-[10px] px-2 py-0.5 rounded-full font-bold">Best Match</span>}
              </div>
            </div>
            <p className="text-[13px] text-[#647087] mb-4 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <div className="flex gap-3 justify-end">
               <button className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 rounded-xl text-[13px] text-[#647087] hover:bg-gray-50 transition-colors"><Edit2 size={13}/> Edit First</button>
               <button className="flex items-center gap-1.5 px-5 py-2 bg-[#415F9D] rounded-xl text-[13px] text-white font-medium hover:bg-[#324B7F] transition-colors">Use This <ChevronRight size={14}/></button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Certifications */}
       <div className="mb-8">
          <label className="flex justify-between items-center mb-3">
            <span className="text-[15px] font-medium text-[#2D3852]">Certification</span>
            <span className="text-[13px] text-[#8490A5]">optional</span>
          </label>
          <div className="flex gap-4 mb-3 items-center">
             <input className="flex-1 bg-[#f6f7fa] text-[#2D3852] rounded-xl px-4 py-3 text-[14px] focus:outline-none" defaultValue="Google Data Analyst" />
             <input className="flex-1 bg-[#f6f7fa] text-[#2D3852] rounded-xl px-4 py-3 text-[14px] focus:outline-none" defaultValue="Google" />
             <input className="w-24 bg-[#f6f7fa] text-[#2D3852] rounded-xl px-4 py-3 text-[14px] focus:outline-none" defaultValue="2020" />
             <button className="text-gray-400 hover:text-red-500 transition-colors"><X size={18}/></button>
          </div>
          <div className="flex gap-4 items-center mb-4">
             <input className="flex-1 bg-[#f6f7fa] placeholder-[#A0ABC0] rounded-xl px-4 py-3 text-[14px] focus:outline-none" placeholder="Certificate" />
             <input className="flex-1 bg-[#f6f7fa] placeholder-[#A0ABC0] rounded-xl px-4 py-3 text-[14px] focus:outline-none" placeholder="Company" />
             <input className="w-24 bg-[#f6f7fa] placeholder-[#A0ABC0] rounded-xl px-4 py-3 text-[14px] focus:outline-none" placeholder="Year" />
             <button className="text-gray-400 hover:text-red-500 transition-colors"><X size={18}/></button>
          </div>
          <button className="px-5 py-2.5 border border-gray-200 rounded-xl text-[13px] font-medium text-[#647087] hover:bg-gray-50 flex items-center justify-center m-auto">+ Add Certification</button>
       </div>

       <div className="mb-10">
          <label className="flex justify-between items-center mb-3">
            <span className="text-[15px] font-medium text-[#2D3852]">Interests / hobbies</span>
            <span className="text-[13px] text-[#8490A5]">optional</span>
          </label>
          <input className="w-full bg-[#f6f7fa] text-[#2D3852] rounded-xl px-4 py-3 text-[14px] focus:outline-none mb-2" defaultValue="Reading, Data visualisation, Badminton" />
          <p className="text-[12px] text-[#8490A5]">Keep it short — 2-3 items max. Avoid generic hobbies like "watching movies".</p>
       </div>
       
       <button onClick={onComplete} className="w-full py-3.5 bg-[#415F9D] text-white rounded-xl text-[15px] font-medium shadow hover:bg-[#324B7F] transition-colors mt-4">
         Check ATS Score
       </button>
    </div>
  );

  return (
    <div className="w-full flex justify-center bg-[#FAFAFC] pb-24 pt-6 px-4 relative">
      <div className="w-full xl:w-[900px] lg:w-[800px] flex flex-col">
          
          <button onClick={onCancel} className="self-end text-[#647087] hover:text-[#2D3852] mb-6 flex items-center gap-1 font-medium transition-colors">
             Cancel 
          </button>

          <div className="bg-white rounded-3xl p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 w-full relative min-h-[600px] flex flex-col">
            
            {/* Progress Bar */}
            <div className="w-full bg-[#f1f3f9] h-1.5 rounded-full mb-10 overflow-hidden">
               <div className="bg-[#B4BBE1] h-full rounded-full transition-all duration-500 ease-out" style={{width: `${progress}%`}}></div>
            </div>

            <div className="flex-1">
              {step === 1 && <Step1 />}
              {step === 2 && <Step2 />}
              {step === 3 && <Step3 />}
              {step === 4 && <Step4 />}
              {step === 5 && <Step5 />}
            </div>

            {/* Bottom Form Navigation Layer */}
            {step < 5 && (
              <div className="pt-8 mt-6 border-t border-gray-50 flex justify-between items-center relative">
                 <button 
                   onClick={prevStep} 
                   className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[14px] font-medium transition-colors ${step === 1 ? 'opacity-0 pointer-events-none' : 'text-[#647087] hover:bg-gray-100 bg-gray-50'}`}
                 >
                   <ChevronLeft size={16}/> Previous
                 </button>
                 <button 
                   onClick={nextStep} 
                   className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-[14px] font-medium bg-[#415F9D] text-white shadow-sm hover:bg-[#324B7F] transition-colors"
                 >
                   Next Step <ChevronRight size={16}/>
                 </button>
              </div>
            )}

          </div>
      </div>
    </div>
  )
}
