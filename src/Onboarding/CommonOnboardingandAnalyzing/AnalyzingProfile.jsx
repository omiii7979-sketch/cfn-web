import React, { useState, useEffect } from 'react';
import { Check, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AnalyzingProfile() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState([
    { id: 1, text: 'Matching degree to job categories', state: 'pending' },
    { id: 2, text: 'Finding skill gaps for your interests', state: 'pending' },
    { id: 3, text: 'Building your personalized roadmap', state: 'pending' }
  ]);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          clearInterval(timer);
          setTimeout(() => navigate('/home'), 1500);
          return 100;
        }
        const diff = Math.random() * 15;
        return Math.min(oldProgress + diff, 100);
      });
    }, 400);

    return () => clearInterval(timer);
  }, [navigate]);

  useEffect(() => {
    const updatedStatus = status.map((item, index) => {
      if (progress >= (index + 1) * 33) {
        return { ...item, state: 'completed' };
      } else if (progress >= index * 33) {
        return { ...item, state: 'loading' };
      }
      return item;
    });
    setStatus(updatedStatus);
  }, [progress]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center font-['Inter',system-ui,sans-serif] p-5">
      <div className="max-w-[600px] w-full text-center flex flex-col items-center gap-8">
        <div className="mb-5">
          <div className="w-[90px] h-[90px] bg-[#3b5998] rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(59,89,152,0.2)] animate-pulse">
            <Check size={48} color="white" strokeWidth={3} />
          </div>
        </div>

        <div>
          <h1 className="text-[32px] text-slate-800 font-bold mb-2 max-sm:text-[26px]">Analyzing Your Profile</h1>
          <p className="text-base text-slate-500">Building your personalized roadmap...</p>
        </div>

        <div className="w-full max-w-[400px] flex flex-col gap-3 items-center">
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#3b5998] rounded-full transition-[width] duration-400 ease-out" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="text-sm text-[#3b5998] font-bold">{Math.round(progress)}%</span>
        </div>

        <div className="w-full max-w-[450px] flex flex-col gap-4">
          {status.map((item) => (
            <div key={item.id} className={`flex items-center gap-4 px-5 py-4 rounded-xl text-left transition-all duration-300 ${item.state === 'completed' ? 'bg-green-50 text-green-800' : item.state === 'loading' ? 'bg-amber-50 text-amber-800' : 'bg-slate-50'}`}>
              <div className="flex items-center justify-center">
                {item.state === 'completed' && <Check size={18} className="text-green-500" />}
                {item.state === 'loading' && <div className="w-[18px] h-[18px] border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>}
                {item.state === 'pending' && <Circle size={18} className="text-gray-300" />}
              </div>
              <span className="text-[15px] font-medium">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
