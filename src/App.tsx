import React, { useState } from 'react';
import { GTSLandingPage } from './components/pages/GTSLandingPage';
import { GTSUnifiedLogin } from './components/admin/GTSUnifiedLogin';
import { GTSExecutivePanel } from './components/admin/GTSExecutivePanel';
import { GTSClientClubPortal } from './components/admin/GTSClientClubPortal';
import { GTSPartnerPortalUnified } from './components/admin/GTSPartnerPortalUnified';
import { GTSB2BPortal } from './components/admin/GTSB2BPortal';
import { GTSCrewApp } from './components/admin/GTSCrewApp';

export type UserRole = 'visitor' | 'executive' | 'manager' | 'dispatcher' | 'operator' | 'sales' |
  'captain' | 'pilot' | 'guide' | 'mechanic' | 'agent' | 'contractor' | 'brand-partner' | 
  'member-bronze' | 'member-silver' | 'member-gold' | 'member-platinum' | 
  'b2b-client' | 'corporate-manager' | 'company-admin' | 'accountant';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  permissions: string[];
}

type ViewMode = 'landing' | 'login' | 'dashboard';

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('landing');
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setViewMode('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setViewMode('landing');
  };

  const handleBackToHome = () => {
    setViewMode('landing');
  };



  const mockUser: User = {
    id: '1',
    name: 'Алексей Иванов',
    email: 'alex@gts.ru',
    role: 'executive',
    permissions: ['admin', 'analytics', 'finance', 'crm', 'calendar', 'staff', 'fleet']
  };



  if (viewMode === 'landing') {
    return <GTSLandingPage onLoginClick={() => setViewMode('login')} />;
  }

  if (viewMode === 'login') {
    return (
      <GTSUnifiedLogin
        onLogin={handleLogin}
        onBack={handleBackToHome}
      />
    );
  }

  if (viewMode === 'dashboard' && user) {
    // Routing based on user role
    switch (user.role) {
      case 'executive':
      case 'manager':
      case 'accountant':
        return (
          <GTSExecutivePanel
            user={user}
            onLogout={handleLogout}
            onBackToHome={handleBackToHome}
          />
        );
      
      case 'member-bronze':
      case 'member-silver':
      case 'member-gold':
      case 'member-platinum':
        return (
          <GTSClientClubPortal
            user={user}
            onLogout={handleLogout}
            onBackToHome={handleBackToHome}
          />
        );
      
      case 'agent':
      case 'contractor':
      case 'brand-partner':
        return (
          <GTSPartnerPortalUnified
            user={user}
            onLogout={handleLogout}
            onBackToHome={handleBackToHome}
          />
        );
      
      case 'b2b-client':
      case 'corporate-manager':
      case 'company-admin':
        return (
          <GTSB2BPortal
            user={user}
            onLogout={handleLogout}
            onBackToHome={handleBackToHome}
          />
        );
      
      case 'captain':
      case 'pilot':
      case 'guide':
      case 'mechanic':
        return (
          <GTSCrewApp
            user={user}
            onLogout={handleLogout}
            onBackToHome={handleBackToHome}
          />
        );
      
      default:
        return (
          <GTSExecutivePanel
            user={mockUser}
            onLogout={handleLogout}
            onBackToHome={handleBackToHome}
          />
        );
    }
  }

  return (
    <GTSLandingPage onLoginClick={() => setViewMode('login')} />
  );
}

export default App;