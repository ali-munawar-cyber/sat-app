import React from 'react';
import { User } from '../types';
import {
  LayoutDashboardIcon,
  FileTextIcon,
  PlusCircleIcon,
  ClipboardCheckIcon,
  LogOutIcon,
  ShieldCheckIcon,
  EyeIcon,
  UsersIcon,
  SunIcon,
  MoonIcon,
  XIcon,
  BarChart3Icon,
  BookOpenIcon } from
'lucide-react';
export type NavItem =
'tracker' |
'changes' |
'create' |
'evidence' |
'analytics' |
'users' |
'prd';
interface SidebarProps {
  user: User;
  activeItem: NavItem;
  onNavigate: (item: NavItem) => void;
  onLogout: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}
export function Sidebar({
  user,
  activeItem,
  onNavigate,
  onLogout,
  darkMode,
  onToggleDarkMode,
  mobileOpen,
  onMobileClose
}: SidebarProps) {
  const isAuditor = user.role === 'auditor';
  const isManager = user.role === 'manager';
  const navItems: {
    id: NavItem;
    label: string;
    icon: React.ReactNode;
  }[] = [
  {
    id: 'tracker',
    label: 'Tracker',
    icon: <LayoutDashboardIcon className="w-5 h-5" />
  },
  {
    id: 'changes',
    label: 'Changes',
    icon: <FileTextIcon className="w-5 h-5" />
  },
  ...(!isAuditor ?
  [
  {
    id: 'create' as NavItem,
    label: 'Create',
    icon: <PlusCircleIcon className="w-5 h-5" />
  }] :

  []),
  {
    id: 'evidence',
    label: 'Evidence',
    icon: <ClipboardCheckIcon className="w-5 h-5" />
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: <BarChart3Icon className="w-5 h-5" />
  },
  ...(isManager ?
  [
  {
    id: 'users' as NavItem,
    label: 'Users',
    icon: <UsersIcon className="w-5 h-5" />
  },
  {
    id: 'prd' as NavItem,
    label: 'PRD',
    icon: <BookOpenIcon className="w-5 h-5" />
  }] :

  [])];

  function handleNav(item: NavItem) {
    onNavigate(item);
    onMobileClose();
  }
  const sidebarContent =
  <aside className="w-64 bg-slate-900 dark:bg-slate-950 text-white flex flex-col h-screen sticky top-0 flex-shrink-0">
      <div className="px-5 py-6 border-b border-slate-700/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <ShieldCheckIcon className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-semibold text-white leading-tight truncate">
                Staff Acknowledgement
              </h1>
              <p className="text-xs text-slate-400">Tracker</p>
            </div>
          </div>
          <button
          onClick={onMobileClose}
          className="lg:hidden text-slate-400 hover:text-white transition-colors p-1"
          aria-label="Close menu">
          
            <XIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="px-5 py-4 border-b border-slate-700/50">
        <p className="text-sm font-medium text-white truncate">{user.name}</p>
        <div className="flex items-center gap-2 mt-1">
          <span
          className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full ${isAuditor ? 'bg-amber-500/20 text-amber-300' : 'bg-blue-500/20 text-blue-300'}`}>
          
            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
          </span>
        </div>
        {isAuditor &&
      <div className="mt-2.5 flex items-center gap-1.5 text-amber-400 bg-amber-500/10 rounded-md px-2.5 py-1.5">
            <EyeIcon className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-xs font-medium">Read Only</span>
          </div>
      }
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => {
        const isActive = activeItem === item.id;
        return (
          <button
            key={item.id}
            onClick={() => handleNav(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-slate-700/70 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
            
              {item.icon}
              {item.label}
            </button>);

      })}
      </nav>

      <div className="px-3 py-4 border-t border-slate-700/50 space-y-1">
        <button
        onClick={onToggleDarkMode}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
        
          {darkMode ?
        <SunIcon className="w-5 h-5" /> :

        <MoonIcon className="w-5 h-5" />
        }
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
        <button
        onClick={onLogout}
        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
        
          <LogOutIcon className="w-5 h-5" />
          Sign out
        </button>
      </div>
    </aside>;

  return (
    <>
      <div className="hidden lg:block">{sidebarContent}</div>
      {mobileOpen &&
      <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/50" onClick={onMobileClose} />
          <div className="relative z-50">{sidebarContent}</div>
        </div>
      }
    </>);

}