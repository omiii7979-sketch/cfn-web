import React, { useState } from 'react';
import HeroSection from './components/HeroSection';
import JobReadinessSection from './components/JobReadinessSection';
import QuickAccessSection from './components/QuickAccessSection';
import BannerSection from './components/BannerSection';
import DailyFocusSection from './components/DailyFocusSection';
import ExploreCategorySection from './components/ExploreCategorySection';
import TrendingJobsSection from './components/TrendingJobsSection';
import JobsForYouSection from './components/JobsForYouSection';
import ReadinessBreakdown from '../pages/ReadinessBreakdown';
import Interviews from '../pages/Interviews';
import Resumes from '../pages/Resumes';
import Skills from '../pages/Skills';

export default function Home({ activeTab }) {
  const [showReadinessBreakdown, setShowReadinessBreakdown] = useState(false);

  return (
    <>
      {/* Pop-up Readiness Breakdown Panel */}
      {showReadinessBreakdown && <ReadinessBreakdown onBack={() => setShowReadinessBreakdown(false)} />}

      {activeTab === 'interviews' ? (
        <Interviews />
      ) : activeTab === 'resume' ? (
        <Resumes />
      ) : activeTab === 'skills' ? (
        <Skills />
      ) : (
        <main className="">
          <HeroSection />
          <div className="mx-[300px]">
            <JobReadinessSection onViewDetails={() => setShowReadinessBreakdown(true)} />
            <QuickAccessSection />
            <BannerSection />
            <DailyFocusSection />
            <ExploreCategorySection />
            <TrendingJobsSection />
            <JobsForYouSection />
          </div>
        </main>
      )}
    </>
  );
}
