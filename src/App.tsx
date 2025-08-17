import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Contexts
import { AuthProvider } from './contexts/AuthContext';
import { SkillProvider } from './contexts/SkillContext';
import { CommunityProvider } from './contexts/CommunityContext';

// Components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Pages
import HomePage from './pages/HomePage';
import SkillsLibraryPage from './pages/SkillsLibraryPage';
import SkillDetailsPage from './pages/SkillDetailsPage';
import DashboardPage from './pages/DashboardPage';
import ResourcesPage from './pages/ResourcesPage';
import AboutPage from './pages/AboutPage';
import CommunityPage from './pages/CommunityPage';
import CalendarPage from './pages/CalendarPage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <Router>
      <AuthProvider>
        <SkillProvider>
          <CommunityProvider>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-grow">
                <AnimatePresence mode="wait">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/skills" element={<SkillsLibraryPage />} />
                    <Route path="/skills/:skillId" element={<SkillDetailsPage />} />
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/resources" element={<ResourcesPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/community" element={<CommunityPage />} />
                    <Route path="/calendar" element={<CalendarPage />} />
                    <Route path="/auth" element={<AuthPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                  </Routes>
                </AnimatePresence>
              </main>
              <Footer />
            </div>
          </CommunityProvider>
        </SkillProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;