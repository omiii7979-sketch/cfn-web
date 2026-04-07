import React, { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

export default function SkillTestActive({ onCancel, onComplete }) {
  const [answers, setAnswers] = useState({ 1: "HLOOKUP" });

  const handleSelect = (qId, option) => {
    setAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const optionsText = ["HLOOKUP", "INDEX", "VLOOKUP", "MATCH"];

  return (
    <div className="w-full flex justify-center bg-[#FAFAFC] pb-24 pt-6 px-4 min-h-screen">
      <div className="w-full xl:w-[1000px] lg:w-[900px] flex flex-col">
         
         <button onClick={onCancel} className="self-end text-[#647087] hover:text-[#2D3852] mb-6 flex items-center gap-1 font-medium transition-colors">
            Cancel Test
         </button>

         <div className="bg-white rounded-[24px] p-10 shadow-[0_4px_30px_rgb(0,0,0,0.03)] border border-gray-50 w-full relative">
            
            {/* Progress Bar */}
            <div className="w-full bg-[#f1f3f9] h-1.5 rounded-full mb-8 overflow-hidden">
               <div className="bg-[#B4BBE1] h-full rounded-full transition-all duration-500 ease-out" style={{width: '20%'}}></div>
            </div>

            <div className="mb-8">
               <h1 className="text-[28px] font-medium text-[#2D3852] mb-1">Question</h1>
               <p className="text-[#647087] text-[15px]">Each question carries 2 points</p>
            </div>

            <div className="flex flex-col gap-6">
              {[1, 2, 3, 4].map((qId) => (
                <div key={qId} className="border border-gray-100 rounded-2xl p-6 bg-white shadow-sm">
                  <h3 className="text-[16px] font-medium text-[#2D3852] mb-5 leading-relaxed">
                    Which Excel function looks up a value in the first column of a range and returns a value from the same row?
                  </h3>
                  
                  <div className="flex flex-col gap-3">
                    {optionsText.map((opt) => {
                      const isSelected = answers[qId] === opt;
                      return (
                        <div 
                          key={opt}
                          onClick={() => handleSelect(qId, opt)}
                          className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${isSelected ? 'bg-[#F0FDF4] border-[#DCFCE7]' : 'bg-white border-gray-100 hover:bg-gray-50'}`}
                        >
                          {isSelected ? (
                             <CheckCircle2 className="text-[#16A34A]" size={18} />
                          ) : (
                             <Circle className="text-gray-300" size={18} />
                          )}
                          <span className={`text-[14px] ${isSelected ? 'text-[#16A34A] font-medium' : 'text-[#647087]'}`}>
                            {opt}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex border-t border-gray-50 pt-8 justify-end">
               <button onClick={onComplete} className="bg-[#415F9D] text-white py-3 px-10 rounded-xl text-[14px] font-medium shadow-sm hover:bg-[#324B7F] transition-colors">
                  Next
               </button>
            </div>

         </div>
      </div>
    </div>
  );
}
