import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<OnboardingStep1 />} />
        <Route path="/home" element={<Home />} />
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
        {/* Add higher level routes here */}
      </Routes>
    </Router>
  );
}






export default App;

