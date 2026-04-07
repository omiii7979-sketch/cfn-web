import React from 'react';
import { Code, Megaphone, PenTool, TrendingUp, DollarSign } from 'lucide-react';

export default function ExploreCategorySection() {
  const categories = [
    { icon: <Code />, title: 'IT & Software', desc: '400+ Open Jobs' },
    { icon: <Megaphone />, title: 'Marketing', desc: '140+ Open Jobs' },
    { icon: <PenTool />, title: 'Design', desc: '200+ Open Jobs' },
    { icon: <TrendingUp />, title: 'Sales', desc: '300+ Open Jobs' },
    { icon: <DollarSign />, title: 'Finance', desc: '150+ Open Jobs' },
  ];

  return (
    <section className="mb-12">
      <h3 className="text-2xl font-semibold text-gray-800 mb-2">Explore by Category</h3>
      <p className="text-gray-500 text-[0.95rem] mb-6">Find opportunities across different industries</p>
      <div className="flex gap-5 overflow-x-auto pb-2.5 scrollbar-thin scrollbar-thumb-gray-200">
        {categories.map((cat, idx) => (
          <div className="min-w-[200px] bg-white border border-gray-200 p-5 rounded-xl shadow-sm" key={idx}>
            <div className="bg-[#e8effa] w-10 h-10 flex items-center justify-center rounded-lg text-[#3b5998] mb-4">{cat.icon}</div>
            <h4 className="font-semibold mb-1">{cat.title}</h4>
            <p className="text-gray-500 text-sm">{cat.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
