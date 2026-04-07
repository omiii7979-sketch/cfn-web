import React from 'react';
import { TrendingUp, Briefcase } from 'lucide-react';

export default function TrendingJobsSection() {
  const jobs = [
    { title: "Project Manager", company: "Alphabet", tag: "Tech" },
    { title: "Software Eng", company: "Microsoft", tag: "Tech" },
    { title: "UX Designer", company: "Figma", tag: "Design" },
    { title: "Data Scientist", company: "OpenAI", tag: "Data" },
    { title: "Product Owner", company: "Spotify", tag: "Product" },
    { title: "Marketing Lead", company: "Nike", tag: "Marketing" },
  ];

  return (
    <section className="mb-12">
      <div className="text-center mb-5">
        <h3 className="text-2xl font-semibold text-gray-800 mb-2">Trending Job Titles</h3>
        <p className="text-gray-500 text-[0.95rem] mb-6">Based on real demand analytics</p>
      </div>
      <div className="flex gap-8 items-center max-md:flex-col">
        <div className="shrink-0 w-[250px]">
          <div className="text-7xl text-center bg-white p-10 rounded-3xl shadow-sm">👨‍💼</div>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-4 max-lg:grid-cols-2">
          {jobs.map((job, idx) => (
            <div className="flex justify-between items-center bg-white px-5 py-4 rounded-xl border border-gray-200" key={idx}>
              <div className="flex items-center gap-3">
                <Briefcase size={16} />
                <div>
                  <h5 className="text-[0.95rem] font-semibold">{job.title}</h5>
                  <p className="text-xs text-gray-500">{job.company}</p>
                </div>
              </div>
              <span className="flex items-center gap-1 text-xs text-emerald-500 bg-emerald-50 px-2 py-1 rounded-xl font-semibold"><TrendingUp size={12}/> Trending</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
