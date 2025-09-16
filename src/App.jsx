import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useUser } from './contexts/UserContext';
import AppShell from './components/AppShell';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Onboarding from './pages/Onboarding';
import BrandingWorkflow from './pages/BrandingWorkflow';
import WebsiteBuilder from './pages/WebsiteBuilder';
import MarketingAssets from './pages/MarketingAssets';
import LegalResources from './pages/LegalResources';

function App() {
  const { state } = useUser();

  return (
    <div className="min-h-screen bg-bg">
      <Routes>
        <Route path="/" element={
          state.isAuthenticated ? <AppShell><Dashboard /></AppShell> : <LandingPage />
        } />
        <Route path="/onboarding" element={<AppShell><Onboarding /></AppShell>} />
        <Route path="/dashboard" element={<AppShell><Dashboard /></AppShell>} />
        <Route path="/branding" element={<AppShell><BrandingWorkflow /></AppShell>} />
        <Route path="/website" element={<AppShell><WebsiteBuilder /></AppShell>} />
        <Route path="/marketing" element={<AppShell><MarketingAssets /></AppShell>} />
        <Route path="/legal" element={<AppShell><LegalResources /></AppShell>} />
      </Routes>
    </div>
  );
}

export default App;