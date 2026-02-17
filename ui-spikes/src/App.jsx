import React, { useState } from 'react';
import { LoginView } from './views/LoginView';
import { DashboardView } from './views/DashboardView';
import { ProjectFormView } from './views/ProjectFormView';
import { SeminarPlanningView } from './views/SeminarPlanningView';
import { Layout } from './components/layout/Layout';

function App() {
  const [currentView, setCurrentView] = useState('login');

  const handleLogin = () => {
    setCurrentView('dashboard');
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'projects':
        return <ProjectFormView />;
      case 'seminars':
        return <SeminarPlanningView />;
      default:
        return <DashboardView />;
    }
  };

  if (currentView === 'login') {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <Layout currentView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </Layout>
  );
}

export default App;
