import React, { useEffect, useState } from 'react';
import { User } from './types';
import { LoginPage } from './pages/LoginPage';
import { ManagerDashboard } from './pages/ManagerDashboard';
import { StaffDashboard } from './pages/StaffDashboard';
import { AuditorDashboard } from './pages/AuditorDashboard';
import {
  getLoggedInUser,
  setLoggedInUser,
  clearLoggedInUser,
  getDarkMode,
  saveDarkMode } from
'./data/mockData';
import { Toaster } from 'sonner';
export function App() {
  // Session persistence: restore user from localStorage on mount
  const [currentUser, setCurrentUser] = useState<User | null>(() =>
  getLoggedInUser()
  );
  // Dark mode: restore from localStorage on mount
  const [darkMode, setDarkMode] = useState<boolean>(() => getDarkMode());
  // Apply dark class to html element whenever darkMode changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);
  function handleToggleDarkMode() {
    setDarkMode((prev) => {
      const next = !prev;
      saveDarkMode(next);
      return next;
    });
  }
  function handleLogin(user: User) {
    setCurrentUser(user);
    setLoggedInUser(user);
  }
  function handleLogout() {
    setCurrentUser(null);
    clearLoggedInUser();
  }
  return (
    <>
      {/* Sonner toast container — positioned top-right */}
      <Toaster
        position="top-right"
        richColors
        closeButton
        theme={darkMode ? 'dark' : 'light'}
        toastOptions={{
          duration: 3000
        }} />
      

      {!currentUser ?
      <LoginPage
        onLogin={handleLogin}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode} /> :

      currentUser.role === 'manager' ?
      <ManagerDashboard
        user={currentUser}
        onLogout={handleLogout}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode} /> :

      currentUser.role === 'staff' ?
      <StaffDashboard
        user={currentUser}
        onLogout={handleLogout}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode} /> :

      currentUser.role === 'auditor' ?
      <AuditorDashboard
        user={currentUser}
        onLogout={handleLogout}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode} /> :


      <LoginPage
        onLogin={handleLogin}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode} />

      }
    </>);

}