import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Commune from './pages/Commune';
import Services from './pages/Services';
import Procedures from './pages/Procedures';
import Documents from './pages/Documents';
import Contact from './pages/Contact';
import Actualites from './pages/Actualites';
import Login from './pages/Login';
import DashboardCitizen from './pages/DashboardCitizen';
import DashboardAgent from './pages/DashboardAgent';
import { NotificationProvider } from './components/NotificationSystem';
import { AuthProvider } from './context/AuthContext';
import { RequestProvider } from './context/RequestContext';

const App: React.FC = () => {
  return (
    <NotificationProvider>
      <AuthProvider>
        <RequestProvider>
          <HashRouter>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="commune" element={<Commune />} />
                <Route path="services" element={<Services />} />
                <Route path="demarches" element={<Procedures />} />
                <Route path="actualites" element={<Actualites />} />
                <Route path="documents" element={<Documents />} />
                <Route path="contact" element={<Contact />} />
                <Route path="login" element={<Login />} />
                <Route path="dashboard" element={<DashboardCitizen />} />
                <Route path="admin-dashboard" element={<DashboardAgent />} />
                {/* Fallback route for 404s - Redirect to Home */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </HashRouter>
        </RequestProvider>
      </AuthProvider>
    </NotificationProvider>
  );
};

export default App;