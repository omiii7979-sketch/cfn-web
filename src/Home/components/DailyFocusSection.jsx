import React from 'react';
import { CheckCircle, FileText, Scissors, Mic, Briefcase } from 'lucide-react';

export default function DailyFocusSection() {
  return (
    <section className="mb-16 mx-auto px-4 mt-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-[22px] font-medium text-[#2D3852]">Daily Focus</h3>
        <span className="text-[14px] font-medium text-[#8490A5]">1/4 done</span>
      </div>

      <div className="flex flex-col gap-4">
        {/* Row 1: Done */}
        <div className="flex justify-between items-center px-5 py-3.5 bg-[#EEFDF3] border border-[#D5F5E3] rounded-xl hover:shadow-sm transition-shadow">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded shrink-0 flex items-center justify-center">
               <FileText className="text-[#38A169] w-[18px] h-[18px]" strokeWidth={2} />
            </div>
            <span className="font-medium text-[#3D4B66] text-[15px]">Complete Resume</span>
          </div>
          <div className="bg-[#22C55E] rounded-full w-[22px] h-[22px] flex items-center justify-center shadow-sm">
             <CheckCircle className="text-white w-4 h-4" strokeWidth={3} />
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex justify-between items-center px-5 py-3.5 bg-white border border-gray-100 rounded-xl shadow-[0_2px_15px_rgb(0,0,0,0.02)] hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded bg-[#F4F5F7] shrink-0 flex items-center justify-center">
               <Scissors className="text-[#647087] w-[18px] h-[18px]" strokeWidth={2} />
            </div>
            <span className="font-medium text-[#3D4B66] text-[15px]">Complete Resume</span>
          </div>
          <button className="bg-[#3C5898] text-white border-none px-6 py-2 rounded-lg text-[13px] font-medium cursor-pointer hover:bg-[#2F4A8A] transition-colors shadow-sm">
            Start
          </button>
        </div>

        {/* Row 3 - Highlighted */}
         <div className="flex justify-between items-center px-5 py-3.5 bg-[#FAFAFF] border-2 border-[#5CA0FC] rounded-xl shadow-[0_4px_15px_rgb(92,160,252,0.1)] hover:shadow-md transition-shadow relative">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded bg-[#EBF3FF] border border-[#5CA0FC] border-dotted shrink-0 flex items-center justify-center relative">
               <Mic className="text-[#3A5CAA] w-[18px] h-[18px]" strokeWidth={2} />
            </div>
            <span className="font-medium text-[#3D4B66] text-[15px]">Complete Resume</span>
          </div>
          <button className="bg-[#3C5898] text-white border-none px-6 py-2 rounded-lg text-[13px] font-medium cursor-pointer hover:bg-[#2F4A8A] transition-colors shadow-sm">
            Start
          </button>
        </div>

        {/* Row 4 */}
        <div className="flex justify-between items-center px-5 py-3.5 bg-white border border-gray-100 rounded-xl shadow-[0_2px_15px_rgb(0,0,0,0.02)] hover:shadow-md transition-shadow">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded bg-[#F4F5F7] shrink-0 flex items-center justify-center">
               <Briefcase className="text-[#647087] w-[18px] h-[18px]" strokeWidth={2} />
            </div>
            <span className="font-medium text-[#3D4B66] text-[15px]">Complete Resume</span>
          </div>
          <button className="bg-[#3C5898] text-white border-none px-6 py-2 rounded-lg text-[13px] font-medium cursor-pointer hover:bg-[#2F4A8A] transition-colors shadow-sm">
            Start
          </button>
        </div>
      </div>
    </section>
  );
}
