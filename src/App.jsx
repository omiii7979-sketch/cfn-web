import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, useOutletContext } from 'react-router-dom';
import Home from './Home/Home';
import CreateAccount from './Auth/CreateAccount';
import OnboardingStep1 from './Onboarding/CommonOnboardingandAnalyzing/OnboardingStep1';
import OnboardingStep2 from './Onboarding/StillStudying/OnboardingStep2';
import OnboardingStep3 from './Onboarding/StillStudying/OnboardingStep3';
import OnboardingStep4 from './Onboarding/StillStudying/OnboardingStep4';
import OnboardingStep2Graduated from './Onboarding/RecentlyGraduated/OnboardingStep2';
import OnboardingStep3Graduated from './Onboarding/RecentlyGraduated/OnboardingStep3';
import OnboardingStep4Graduated from './Onboarding/RecentlyGraduated/OnboardingStep4';
import OnboardingStep2Working from './Onboarding/WorkingWanttoSwitch/OnboardingStep2';
import OnboardingStep3Working from './Onboarding/WorkingWanttoSwitch/OnboardingStep3';
import OnboardingStep4Working from './Onboarding/WorkingWanttoSwitch/OnboardingStep4';
import OnboardingStep2GapYear from './Onboarding/GapYear/OnboardingStep2';
import OnboardingStep3GapYear from './Onboarding/GapYear/OnboardingStep3';
import OnboardingStep4GapYear from './Onboarding/GapYear/OnboardingStep4';
import AnalyzingProfile from './Onboarding/CommonOnboardingandAnalyzing/AnalyzingProfile';
import Navbar from './Home/components/Navbar';
import FooterSection from './Home/components/FooterSection';
import Notifications from './pages/Notifications';
import ReadinessBreakdown from './pages/ReadinessBreakdown';
import ChatWithHR from './pages/ChatWithHR';

function AppLayout() {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen flex flex-col relative bg-white font-['Inter',system-ui,-apple-system,sans-serif] text-gray-800">
      <Navbar
        setIsNotificationsOpen={setIsNotificationsOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {isNotificationsOpen && <Notifications onClose={() => setIsNotificationsOpen(false)} />}

      <div className="flex-1 flex flex-col">
        <Outlet context={{ activeTab }} />
      </div>

      <FooterSection />
    </div>
  );
}

function HomeWrapper() {
  const { activeTab } = useOutletContext();
  return <Home activeTab={activeTab} />;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Onboarding routes — no navbar/notifications */}
        <Route path="/" element={<OnboardingStep1 />} />
        <Route path="/sign-in" element={<CreateAccount />} />
        <Route path="/onboarding/step-1" element={<OnboardingStep1 />} />
        <Route path="/onboarding/studying/step-2" element={<OnboardingStep2 />} />
        <Route path="/onboarding/studying/step-3" element={<OnboardingStep3 />} />
        <Route path="/onboarding/studying/step-4" element={<OnboardingStep4 />} />
        <Route path="/onboarding/graduated/step-2" element={<OnboardingStep2Graduated />} />
        <Route path="/onboarding/graduated/step-3" element={<OnboardingStep3Graduated />} />
        <Route path="/onboarding/graduated/step-4" element={<OnboardingStep4Graduated />} />
        <Route path="/onboarding/working/step-2" element={<OnboardingStep2Working />} />
        <Route path="/onboarding/working/step-3" element={<OnboardingStep3Working />} />
        <Route path="/onboarding/working/step-4" element={<OnboardingStep4Working />} />
        <Route path="/onboarding/gap-year/step-2" element={<OnboardingStep2GapYear />} />
        <Route path="/onboarding/gap-year/step-3" element={<OnboardingStep3GapYear />} />
        <Route path="/onboarding/gap-year/step-4" element={<OnboardingStep4GapYear />} />
        <Route path="/onboarding/analyzing" element={<AnalyzingProfile />} />

        {/* App routes — with navbar, notifications, footer */}
        <Route element={<AppLayout />}>
          <Route path="/home" element={<HomeWrapper />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/readiness" element={<ReadinessBreakdown />} />
          <Route path="/chat" element={<ChatWithHR />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
