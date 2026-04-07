import React from 'react';
import { Briefcase, MapPin, Search, ChevronDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section style={{backgroundImage : "url('/Herosection.jpg')" , backgroundSize : "cover" , backgroundPosition : "center"}} className="relative pt-[70px] pb-12 text-center overflow-hidden">
      <div className="mx-auto px-4 z-10 relative">
        <h1 className="text-[38px] font-semibold text-[#2D3852] mb-3">
          Find Your Next Opportunity - Fast
        </h1>
        <p className="text-[#647087] text-[16px] mb-8 mx-auto">
          Discover jobs tailored to your skills, goals, and experience. Join thousands finding their perfect role.
        </p>

        {/* Search Bar Card */}
        <div className="bg-white rounded-2xl p-4 shadow-[0_4px_25px_rgb(0,0,0,0.04)] border border-gray-50 text-left relative z-20 mx-[200px]">
          <div className="flex gap-3 max-md:flex-col">
            {/* Job Input */}
            <div className="flex items-center flex-[1.4] px-4 py-3 bg-[#F4F5F7] rounded-lg h-12">
              <Briefcase className="text-[#8490A5] mr-3 w-4 h-4 shrink-0" />
              <input 
                type="text" 
                placeholder="Job title, skills, or keywords" 
                className="bg-transparent border-none outline-none w-full text-[14px] text-[#2F3A56] placeholder-[#8490A5]" 
              />
            </div>

            {/* Location Input */}
            <div className="flex items-center flex-1 px-4 py-3 bg-[#F4F5F7] rounded-lg h-12">
              <MapPin className="text-[#8490A5] mr-3 w-4 h-4 shrink-0" />
              <input 
                type="text" 
                placeholder="City or remote" 
                className="bg-transparent border-none outline-none w-full text-[14px] text-[#2F3A56] placeholder-[#8490A5]" 
              />
              <ChevronDown className="text-[#8490A5] ml-2 w-4 h-4 cursor-pointer shrink-0" />
            </div>

            {/* Search Button */}
            <button className="flex items-center justify-center bg-[#415F9D] text-white border-none px-6 rounded-lg text-[14px] font-medium cursor-pointer hover:bg-[#324B7F] transition-colors duration-200 h-12 max-md:w-full shrink-0">
              <Search className="w-4 h-4 mr-2" />
              Search Job
            </button>
          </div>

          {/* Popular Tags */}
          <div className="flex flex-wrap items-center gap-2.5 mt-3 pt-0.5 text-[12px]">
            <span className="font-medium text-[#8490A5]">Popular:</span>
            <span className="bg-[#F4F5F7] px-2.5 py-1 rounded-md text-[#414E6E] font-medium cursor-pointer hover:bg-gray-200 transition-colors">UI Designer</span>
            <span className="bg-[#F4F5F7] px-2.5 py-1 rounded-md text-[#414E6E] font-medium cursor-pointer hover:bg-gray-200 transition-colors">Data Analyst</span>
            <span className="bg-[#F4F5F7] px-2.5 py-1 rounded-md text-[#414E6E] font-medium cursor-pointer hover:bg-gray-200 transition-colors">Product Manager</span>
          </div>
        </div>
      </div>
    </section>
  );
}
