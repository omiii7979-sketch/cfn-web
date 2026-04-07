import React from 'react';
import { Bookmark, MapPin, Building } from 'lucide-react';

export default function JobsForYouSection() {
  const jobs = Array(9).fill({
    role: "Social Media Manager",
    company: "Meta",
    location: "Pune, Maharashtra",
    posted: "12 hours ago",
    type: "Full Time"
  });

  return (
    <section className="mb-15">
      <div className="flex justify-between items-center mb-5">
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">Job for you</h3>
          <p className="text-gray-500 text-[0.95rem] mb-6">Jobs based on your activity and profile matches!</p>
        </div>
        <button className="bg-[#3b5998] text-white border-none px-5 py-2 rounded-full cursor-pointer">View All</button>
      </div>

      <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-md:grid-cols-1">
        {jobs.map((job, idx) => (
          <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow duration-200" key={idx}>
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 bg-[#e8effa] text-[#3b5998] flex items-center justify-center rounded-lg font-bold text-xl">M</div>
              <div>
                <h4 className="text-lg font-semibold mb-0.5">{job.role}</h4>
                <p className="text-sm text-gray-500">{job.company}</p>
              </div>
              <button className="ml-auto bg-transparent border-none text-gray-500 cursor-pointer hover:text-[#3b5998]"><Bookmark size={16} /></button>
            </div>
            <div className="flex gap-2.5 mb-5 flex-wrap">
              <span className="flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded text-gray-500"><Building size={12}/> {job.type}</span>
              <span className="flex items-center gap-1 text-xs bg-gray-100 px-2 py-1 rounded text-gray-500"><MapPin size={12}/> {job.location}</span>
            </div>
            <div className="flex justify-between items-center border-t border-gray-200 pt-4">
              <p className="text-xs text-gray-500">{job.posted}</p>
              <button className="bg-white text-[#3b5998] border border-[#3b5998] px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer hover:bg-[#3b5998] hover:text-white transition-all duration-200">Apply Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
