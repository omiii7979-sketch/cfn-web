import React from 'react';
import { Pause } from 'lucide-react';

export default function InterviewSession({ interview, onBack, onComplete }) {
  return (
    <div className="w-full bg-[#FAFAFC] pt-10 min-h-[calc(100vh-80px)] flex justify-center pb-20">
      <div className="w-full xl:w-[900px] lg:w-[800px] bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col p-2 h-fit">
        <div className="w-full bg-white rounded-[20px] p-4 relative flex flex-col">
            
          {/* Grey Video Placeholder */}
          <div className="w-full h-[450px] bg-[#D6D6D6] rounded-xl relative mb-6 flex flex-col items-center justify-end pb-8">
             <div className="text-white font-bold text-[22px] mb-4 drop-shadow-md tracking-wider">00 : 15</div>
             <div className="flex gap-4">
                <button className="w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors">
                  <Pause className="w-4 h-4 text-gray-500" fill="currentColor" strokeWidth={0} />
                </button>
                <button className="w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors">
                  <Pause className="w-4 h-4 text-gray-500" fill="currentColor" strokeWidth={0} />
                </button>
                <button className="w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-colors">
                  <Pause className="w-4 h-4 text-gray-500" fill="currentColor" strokeWidth={0} />
                </button>
             </div>
          </div>

          {/* Question Details */}
          <div className="px-2">
            <div className="flex justify-between items-center mb-2">
               <span className="text-[13px] font-medium text-[#647087]">Question</span>
               <span className="text-[13px] font-bold text-[#647087]">2 / 8</span>
            </div>
            <h2 className="text-[20px] font-medium text-[#2D3852] mb-6">
               Tell me about time you had to learn something new quickly
            </h2>

            {/* Instruction Text */}
            <div className="bg-[#F4F7FC] rounded-xl p-5 mb-8 border border-[#E9EEF7]">
               <h4 className="text-[14.5px] font-medium text-[#2D3852] mb-2">Instruction / Helper Text:</h4>
               <ul className="text-[13px] text-[#647087] leading-[1.8] list-none m-0 p-0 font-medium">
                 <li>Your camera and mic are active</li>
                 <li>Answer each question within the given time</li>
                 <li>Speak naturally and stay concise</li>
               </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button 
                 onClick={onBack} 
                 className="flex-1 bg-white border border-gray-200 text-[#647087] py-3.5 rounded-xl text-[14px] font-medium shadow-sm hover:bg-gray-50 transition-colors"
              >
                 Cancel Session
              </button>
              <button 
                 onClick={onComplete} 
                 className="flex-1 bg-[#415F9D] text-white py-3.5 rounded-xl text-[14px] font-medium shadow-sm hover:bg-[#324B7F] transition-colors"
              >
                 Submit Test & View Results
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
