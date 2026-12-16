/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DesktopSidebar } from './components/BottomNav';
import { AppProvider, useApp } from './context/AppContext';
import { BusMorning } from './screens/BusMorning';
import { CampusMap } from './screens/CampusMap';
import { CampusRadio } from './screens/CampusRadio';
import { DepartmentWar } from './screens/DepartmentWar';
import { FinalsSurvival } from './screens/FinalsSurvival';
import { FocusRoom } from './screens/FocusRoom';
import { FocusTimer } from './screens/FocusTimer';
import { HomeOverview } from './screens/HomeOverview';
import { MascotCollection } from './screens/MascotCollection';
import { UserProfile } from './screens/UserProfile';

const ScreenRouter: React.FC = () => {
  const { screen, toastMessage } = useApp();

  const renderScreen = () => {
    switch (screen) {
      case 'home':
        return <HomeOverview />;
      case 'map':
        return <CampusMap />;
      case 'mascots':
        return <MascotCollection />;
      case 'profile':
        return <UserProfile />;
      case 'timer':
        return <FocusTimer />;
      case 'room':
        return <FocusRoom />;
      case 'radio':
        return <CampusRadio />;
      case 'department-war':
        return <DepartmentWar />;
      case 'bus-morning':
        return <BusMorning />;
      case 'finals-survival':
        return <FinalsSurvival />;
      default:
        return <HomeOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-light-background text-light-on-background flex">
      <DesktopSidebar />
      <div className="flex-1 min-w-0 relative">
        {renderScreen()}

        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-light-inverse-surface text-light-inverse-on-surface border-2 border-light-secondary-container shadow-xl font-label text-label-md whitespace-nowrap max-w-[90vw] truncate pointer-events-none"
          >
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <ScreenRouter />
    </AppProvider>
  );
}
