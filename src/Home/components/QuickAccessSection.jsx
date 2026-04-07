import React from 'react';
import { FilePlus, Target, PieChart, PenTool } from 'lucide-react';

export default function QuickAccessSection() {
  const items = [
    { icon: <FilePlus size={28} />, title: 'Complete Resume' },
    { icon: <Target size={28} />, title: 'Mock Interview' },
    { icon: <PieChart size={28} />, title: 'Career Profile' },
    { icon: <PenTool size={28} />, title: 'Skill Tests' },
  ];

  return (
    <section className="mb-12">
      <h3 className="text-2xl font-semibold text-gray-800 mb-2">Quick Access</h3>
      <div className="flex gap-5 max-md:flex-wrap">
        {items.map((item, index) => (
          <div className="flex-1 bg-white p-5 rounded-xl shadow-sm flex flex-col items-center text-center font-medium cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 max-md:min-w-[calc(50%-10px)]" key={index}>
            <div className="text-[#3b5998] mb-2.5">{item.icon}</div>
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
