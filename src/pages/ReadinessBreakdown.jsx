import React from 'react';
import { ChevronLeft, X } from 'lucide-react';

export default function ReadinessBreakdown({ onBack }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-500/60 backdrop-blur-sm p-4" onClick={onBack}>
      <div 
        className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-y-auto max-h-[90vh] relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close specific button in absolute top-right, standard for modals */}
        <button 
          onClick={onBack}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-700 transition"
        >
          <X size={24} />
        </button>

        {/* Modal Header */}
        <div className="px-10 pt-12 pb-6">
          <button 
            onClick={onBack}
            className="flex items-center text-gray-500 hover:text-gray-800 transition-colors text-sm font-medium mb-8"
          >
            <ChevronLeft size={18} />
            Back
          </button>

          <h1 className="text-3xl font-bold text-gray-900 mb-1">
            Readiness breakdown
          </h1>
          <p className="text-gray-500 text-sm">
            Fix this to get job-ready faster.
          </p>
        </div>

        {/* Nested Cards container */}
        <div className="px-10 pb-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-start flex-1 overflow-y-auto">
          
          {/* Left Column */}
          <div className="flex flex-col gap-6">
            
            {/* Resume Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Resume</h2>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-500">Missing key sections</span>
                <span className="text-sm font-medium text-gray-900">65%</span>
              </div>
              
              <div className="h-2 w-full bg-indigo-100 rounded-full mb-4 overflow-hidden flex">
                <div className="h-full bg-indigo-600 rounded-full transition-all duration-500" style={{ width: '65%' }}></div>
              </div>
              
              <p className="text-sm text-red-500 mb-6">Missing: Project Section</p>
              
              <button className="w-full bg-[#3b5998] hover:bg-[#2a4175] text-white font-medium py-3 rounded-lg transition-colors">
                Improve Resume
              </button>
            </div>

            {/* Skills Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Skills</h2>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-500">2 tests completed</span>
                <span className="text-sm font-medium text-gray-900">70%</span>
              </div>
              
              <div className="h-2 w-full bg-indigo-100 rounded-full mb-4 overflow-hidden flex">
                <div className="h-full bg-indigo-600 rounded-full transition-all duration-500" style={{ width: '70%' }}></div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-medium rounded-full">React 80%</span>
                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-medium rounded-full">Excel 74%</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-500 text-xs font-medium rounded-full">SQL pending</span>
              </div>
              
              <button className="w-full bg-[#3b5998] hover:bg-[#2a4175] text-white font-medium py-3 rounded-lg transition-colors">
                Improve Resume
              </button>
            </div>

          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            
            {/* Interview Readiness Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Interview Readiness</h2>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-500">0 mock interviews done</span>
                <span className="text-sm font-medium text-gray-900">50%</span>
              </div>
              
              <div className="h-2 w-full bg-indigo-100 rounded-full mb-4 overflow-hidden flex">
                <div className="h-full bg-indigo-600 rounded-full transition-all duration-500" style={{ width: '50%' }}></div>
              </div>
              
              <p className="text-sm text-gray-500 mb-6 mt-2">Complete 3 mock interviews to unlock your full score</p>
              
              <button className="w-full bg-[#3b5998] hover:bg-[#2a4175] text-white font-medium py-3 rounded-lg transition-colors">
                Improve Resume
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
