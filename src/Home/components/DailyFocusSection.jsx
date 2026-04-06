import React from 'react';
import { CheckCircle, Clock } from 'lucide-react';
import '../Home.css';

export default function DailyFocusSection() {
  const tasks = [
    { title: "Complete Profile setup", done: true },
    { title: "Complete Resume", done: false },
    { title: "Attempt mock interview", done: false },
    { title: "Take logical reasoning test", done: false },
  ];
  
  return (
    <section className="daily-focus-section">
      <div className="section-header">
        <h3 className="section-title">Daily Focus</h3>
        <span className="date-badge">14 June</span>
      </div>
      <div className="tasks-list">
        {tasks.map((task, idx) => (
          <div className={`task-item ${task.done ? 'task-done' : ''}`} key={idx}>
            <div className="task-info">
              {task.done ? <CheckCircle className="task-icon done" /> : <Clock className="task-icon pending" />}
              <span>{task.title}</span>
            </div>
            {task.done ? 
              <span className="status-badge done">✔</span> : 
              <button className="task-btn">Start</button>
            }
          </div>
        ))}
      </div>
    </section>
  );
}
