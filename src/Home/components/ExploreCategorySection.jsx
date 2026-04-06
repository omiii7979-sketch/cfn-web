import React from 'react';
import { Code, Megaphone, PenTool, TrendingUp, DollarSign } from 'lucide-react';
import '../Home.css';

export default function ExploreCategorySection() {
  const categories = [
    { icon: <Code />, title: 'IT & Software', desc: '400+ Open Jobs' },
    { icon: <Megaphone />, title: 'Marketing', desc: '140+ Open Jobs' },
    { icon: <PenTool />, title: 'Design', desc: '200+ Open Jobs' },
    { icon: <TrendingUp />, title: 'Sales', desc: '300+ Open Jobs' },
    { icon: <DollarSign />, title: 'Finance', desc: '150+ Open Jobs' },
  ];

  return (
    <section className="explore-category-section">
      <h3 className="section-title">Explore by Category</h3>
      <p className="section-subtitle">Find opportunities across different industries</p>
      <div className="category-scroll">
        {categories.map((cat, idx) => (
          <div className="category-card" key={idx}>
            <div className="category-icon">{cat.icon}</div>
            <h4>{cat.title}</h4>
            <p>{cat.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
