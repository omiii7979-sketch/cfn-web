import React, { useState } from 'react';
import { Bell, MessageSquare } from 'lucide-react';
import HeroSection from './components/HeroSection';
import JobReadinessSection from './components/JobReadinessSection';
import QuickAccessSection from './components/QuickAccessSection';
import BannerSection from './components/BannerSection';
import DailyFocusSection from './components/DailyFocusSection';
import ExploreCategorySection from './components/ExploreCategorySection';
import TrendingJobsSection from './components/TrendingJobsSection';
import JobsForYouSection from './components/JobsForYouSection';
import FooterSection from './components/FooterSection';
import Notifications from '../pages/Notifications';
import ReadinessBreakdown from '../pages/ReadinessBreakdown';
import ChatWithHR from '../pages/ChatWithHR';
import './Home.css';

export default function Home() {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [showReadinessBreakdown, setShowReadinessBreakdown] = useState(false);
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="home-container relative">
      {/* Pop-up Readiness Breakdown Panel */}
      {showReadinessBreakdown && <ReadinessBreakdown onBack={() => setShowReadinessBreakdown(false)} />}
      
      {!isNotificationsOpen && (
        <header className="top-nav">
          <div className="nav-brand">JobFinder</div>
          <nav className="nav-links">
            <a href="#" className="active" onClick={() => setShowChat(false)}>Home</a>
            <a href="#">Jobs</a>
            <a href="#">Courses</a>
            <a href="#">Interview</a>
            <a href="#">Profile</a>
          </nav>
          <div className="nav-actions flex items-center gap-4">
            
            {/* Chat Icon */}
            <button 
              onClick={() => setShowChat(true)}
              className={`relative hover:text-[#3b5998] transition-colors ${showChat ? 'text-[#3b5998]' : 'text-gray-600'}`}
             >
              <MessageSquare size={22} />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            {/* Notifications Bell */}
            <button 
              onClick={() => setIsNotificationsOpen(true)}
              className="relative text-gray-600 hover:text-gray-900 transition-colors"
             >
              <Bell size={24} />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="nav-avatar"></div>
          </div>
        </header>
      )}

      {/* Slide-over Notifications Panel */}
      {isNotificationsOpen && <Notifications onClose={() => setIsNotificationsOpen(false)} />}

      {showChat ? (
        <ChatWithHR />
      ) : (
        <main className="main-content">
          <HeroSection />
          <JobReadinessSection onViewDetails={() => setShowReadinessBreakdown(true)} />
          <QuickAccessSection />
          <BannerSection />
          <DailyFocusSection />
          <ExploreCategorySection />
          <TrendingJobsSection />
          <JobsForYouSection />
        </main>
      )}

      <FooterSection />
    </div>
  );
}
