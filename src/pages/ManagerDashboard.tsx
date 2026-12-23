import React, { useState } from 'react';
import { User } from '../types';
import { Sidebar, NavItem } from '../components/Sidebar';
import { TrackerView } from '../components/TrackerView';
import { ChangesTable } from '../components/ChangesTable';
import { CreateChangeForm } from '../components/CreateChangeForm';
import { EvidenceView } from '../components/EvidenceView';
import { UserManagement } from '../components/UserManagement';
import { AnalyticsView } from '../components/AnalyticsView';
import { PRDDocument } from './PRDDocument';
import { MenuIcon, SunIcon, MoonIcon } from 'lucide-react';
interface ManagerDashboardProps {
  user: User;
  onLogout: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}
export function ManagerDashboard({
  user,
  onLogout,
  darkMode,
  onToggleDarkMode
}: ManagerDashboardProps) {
  const [activeView, setActiveView] = useState<NavItem>('tracker');
  const [mobileOpen, setMobileOpen] = useState(false);
  function renderView() {
    switch (activeView) {
      case 'tracker':
        return <TrackerView user={user} />;
      case 'changes':
        return <ChangesTable user={user} />;
      case 'create':
        return <CreateChangeForm user={user} />;
      case 'evidence':
        return <EvidenceView user={user} />;
      case 'analytics':
        return <AnalyticsView user={user} />;
      case 'users':
        return <UserManagement user={user} />;
      case 'prd':
        return <PRDDocument />;
      default:
        return <TrackerView user={user} />;
    }
  }
  return (
    <div className="flex min-h-screen w-full bg-slate-50 dark:bg-slate-900 transition-colors">
      <Sidebar
        user={user}
        activeItem={activeView}
        onNavigate={setActiveView}
        onLogout={onLogout}
        darkMode={darkMode}
        onToggleDarkMode={onToggleDarkMode}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Open menu">
            
            <MenuIcon className="w-5 h-5" />
          </button>
          <span className="text-sm font-semibold text-slate-900 dark:text-white flex-1">
            Staff Acknowledgement Tracker
          </span>
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Toggle dark mode">
            
            {darkMode ?
            <SunIcon className="w-4 h-4" /> :

            <MoonIcon className="w-4 h-4" />
            }
          </button>
        </header>
        <main className="flex-1 p-4 lg:p-8 overflow-auto">{renderView()}</main>
      </div>
    </div>);

}