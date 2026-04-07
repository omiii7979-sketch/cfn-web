import React from 'react';
import { Bell, MessageSquare } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar({ setIsNotificationsOpen, activeTab, setActiveTab }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isChat = location.pathname === '/chat';

  return (
    <header className="flex justify-between items-center px-10 pt-4 bg-white shadow-[0_2px_10px_rgb(0,0,0,0.02)] sticky top-0 z-[100]">
      <div className="text-[22px] font-bold text-[#3C5898] cursor-pointer pb-4 flex items-center gap-2" onClick={() => { setActiveTab('home'); navigate('/home'); }}>
        <div className="w-8 h-8 rounded-full bg-[#3C5898] flex items-center justify-center">
            <span className="text-white text-xs font-bold">C</span>
        </div>
        Call for Naukri
      </div>
      <nav className="flex gap-[40px] items-end h-full">
        <button 
          className={`no-underline font-medium transition-colors duration-200 border-b-[3px] pb-4 ${activeTab === 'home' && !isChat ? 'text-[#3C5898] border-[#3C5898]' : 'text-[#647087] border-transparent hover:text-[#3C5898]'}`} 
          onClick={() => { setActiveTab('home'); navigate('/home'); }}
        >
          Home
        </button>
        <button className="no-underline font-medium text-[#647087] border-b-[3px] border-transparent hover:text-[#3C5898] pb-4 transition-colors duration-200">
          job
        </button>
        <button 
          className={`no-underline font-medium transition-colors duration-200 border-b-[3px] pb-4 ${activeTab === 'interviews' && !isChat ? 'text-[#3C5898] border-[#3C5898]' : 'text-[#647087] border-transparent hover:text-[#3C5898]'}`} 
          onClick={() => { setActiveTab('interviews'); navigate('/home'); }}
        >
          Interviews
        </button>
        <button 
          className={`no-underline font-medium transition-colors duration-200 border-b-[3px] pb-4 ${activeTab === 'resume' && !isChat ? 'text-[#3C5898] border-[#3C5898]' : 'text-[#647087] border-transparent hover:text-[#3C5898]'}`} 
          onClick={() => { setActiveTab('resume'); navigate('/home'); }}
        >
          Resume
        </button>
        <button 
          className={`no-underline font-medium transition-colors duration-200 border-b-[3px] pb-4 ${activeTab === 'skills' && !isChat ? 'text-[#3C5898] border-[#3C5898]' : 'text-[#647087] border-transparent hover:text-[#3C5898]'}`} 
          onClick={() => { setActiveTab('skills'); navigate('/home'); }}
        >
          Skills
        </button>
      </nav>
      <div className="flex items-center gap-6 pb-4">
        {/* Chat Icon */}
        <button
          onClick={() => navigate('/chat')}
          className={`relative hover:text-[#3b5998] transition-colors ${isChat ? 'text-[#3b5998]' : 'text-gray-500'}`}
        >
          <MessageSquare strokeWidth={1.5} size={22} />
          <span className="absolute -top-0.5 -right-0.5 w-[9px] h-[9px] bg-red-500 rounded-full border-[1.5px] border-white"></span>
        </button>

        {/* Notifications Bell */}
        <button
          onClick={() => setIsNotificationsOpen(true)}
          className="relative text-gray-500 hover:text-gray-800 transition-colors"
        >
          <Bell strokeWidth={1.5} size={24} />
          <span className="absolute top-0 right-0 w-[9px] h-[9px] bg-red-500 rounded-full border-[1.5px] border-white"></span>
        </button>

        <div className="w-9 h-9 rounded-full bg-gray-200 ml-2 shadow-sm border border-gray-100 overflow-hidden">
          <img src="https://ui-avatars.com/api/?name=User&background=cbd5e1" alt="Profile" className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  );
}
