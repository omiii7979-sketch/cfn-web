import React from 'react';

const Star = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C12 8 13.5 10.5 24 12C13.5 13.5 12 16 12 24C12 16 10.5 13.5 0 12C10.5 10.5 12 8 12 0Z" />
  </svg>
);

export default function BannerSection() {
  return (
    <section className="mb-16 mx-auto px-4 mt-6">
      <div className="relative overflow-hidden bg-gradient-to-r from-[#F2F5FF] via-[#ECE3FF] to-[#EFF2FF] rounded-[24px] border border-[#DEE5FC] p-10 md:p-14 flex items-center shadow-[0_4px_20px_rgb(0,0,0,0.03)] min-h-[280px]">
        
        {/* Background Sparkles */}
        <Star className="absolute top-[20%] left-[28%] w-14 h-14 text-white z-0" />
        <Star className="absolute bottom-[20%] right-[18%] w-20 h-20 text-white z-0" />
        <Star className="absolute top-[15%] right-[5%] w-10 h-10 text-white z-0" />

        {/* Left Side: Mock Illustration */}
        <div className="relative w-[35%] flex justify-center items-center shrink-0 max-md:hidden z-10 pl-6">
           <div className="w-[180px] h-[200px] bg-gradient-to-b from-[#8CA3FF] to-[#AFA1FF] rounded-t-[14px] rounded-b-md flex flex-col justify-end items-center relative shadow-xl border-b-[3px] border-[#768FFF]">
              {/* Clipboard top clip */}
              <div className="absolute -top-5 w-14 h-10 bg-[#FFC53D] rounded-lg border-2 border-[#F59E0B] left-1/2 -translate-x-1/2 shadow-sm">
                <div className="w-7 h-7 bg-[#FDE047] rounded-full absolute -top-3 left-1/2 -translate-x-1/2 shadow-inner"></div>
              </div>
              
              {/* Paper overlay */}
              <div className="w-[150px] h-[170px] bg-white rounded-lg mt-8 relative p-4 text-[#3A5CAA] flex flex-col gap-3 shadow-md z-10">
                 {/* Checklist items */}
                 <div className="flex items-center gap-3">
                   <div className="w-5 h-5 bg-[#5CA0FC] rounded shadow flex items-center justify-center text-white text-[11px] font-black">✓</div>
                   <div className="w-[70px] h-2 bg-gray-200 rounded-full"></div>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="w-5 h-5 bg-[#5CA0FC] rounded shadow flex items-center justify-center text-white text-[11px] font-black">✓</div>
                   <div className="w-[60px] h-2 bg-gray-200 rounded-full"></div>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="w-5 h-5 bg-[#5CA0FC] rounded shadow flex items-center justify-center text-white text-[11px] font-black">✓</div>
                   <div className="w-[75px] h-2 bg-gray-200 rounded-full"></div>
                 </div>
              </div>
              
              {/* Charts overlay */}
              <div className="absolute bottom-[-10px] left-[-20px] w-10 h-16 bg-[#38BDF8] rounded-t-md border-t border-[#0284C7] shadow-lg z-20"></div>
              <div className="absolute bottom-[-10px] left-[20px] w-10 h-20 bg-[#FACC15] rounded-t-md border-t border-[#CA8A04] shadow-lg z-20"></div>
              <div className="absolute bottom-[-10px] left-[60px] w-10 h-[100px] bg-[#F472B6] rounded-t-md border-t border-[#BE185D] shadow-lg z-20"></div>
              
              {/* Coins */}
              <div className="absolute top-[25%] -left-10 w-9 h-9 rounded-full bg-[#FFD026] border-2 border-[#F59E0B] shadow-lg text-[#B45309] font-black flex items-center justify-center text-[12px] z-30">C</div>
              <div className="absolute bottom-[35%] -right-8 w-9 h-9 rounded-full bg-[#FFD026] border-2 border-[#F59E0B] shadow-lg text-[#B45309] font-black flex items-center justify-center text-[12px] z-30">C</div>
           </div>
        </div>

        {/* Right Side: Text & CTA */}
        <div className="flex-1 md:pl-16 relative z-10 flex flex-col items-start max-md:items-center max-md:text-center text-left py-4">
          <h2 className="text-[28px] md:text-[32px] font-bold leading-tight text-[#2F3A56] mb-8 tracking-tight drop-shadow-sm">
            Turn every attempt into progress and<br className="hidden md:block"/> successfully crack your interview in just<br className="hidden md:block"/> three tries
          </h2>
          <button className="bg-[#415F9D] text-white border-none px-8 py-3 rounded-xl text-[15px] font-medium cursor-pointer hover:bg-[#324B7F] transition-colors duration-200 shadow-md">
            Start Practice
          </button>
        </div>
      </div>
    </section>
  );
}
