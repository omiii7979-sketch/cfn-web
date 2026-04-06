import React from 'react';
import { FilePlus, Target, PieChart, PenTool } from 'lucide-react';
import '../Home.css';

export default function QuickAccessSection() {
  const items = [
    { icon: <FilePlus size={28} />, title: 'Complete Resume' },
    { icon: <Target size={28} />, title: 'Mock Interview' },
    { icon: <PieChart size={28} />, title: 'Career Profile' },
    { icon: <PenTool size={28} />, title: 'Skill Tests' },
  ];

  return (
    <section className="quick-access-section">
      <h3 className="section-title">Quick Access</h3>
      <div className="quick-access-grid">
        {items.map((item, index) => (
          <div className="quick-access-item" key={index}>
            <div className="icon-wrapper">{item.icon}</div>
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
