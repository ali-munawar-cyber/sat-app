import React, { useState } from 'react';
import {
  getChangesForStaff,
  getUserById,
  getAcknowledgementForUser,
  getQueryStatusForStaff,
  getLatestReminderForUserChange } from
'../data/mockData';
import { Change, User } from '../types';
import { ChangeDetail } from '../components/ChangeDetail';
import {
  ShieldCheckIcon,
  LogOutIcon,
  CalendarIcon,
  UserIcon,
  CheckCircle2Icon,
  ClockIcon,
  SunIcon,
  MoonIcon,
  MessageSquareIcon,
  MessageSquareDotIcon,
  BellRingIcon } from
'lucide-react';
interface StaffDashboardProps {
  user: User;
  onLogout: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}
export function StaffDashboard({
  user,
  onLogout,
  darkMode,
  onToggleDarkMode
}: StaffDashboardProps) {
  const [selectedChange, setSelectedChange] = useState<Change | null>(null);
  const [, setForceUpdate] = useState(0);
  const changes = getChangesForStaff(user.id);
  function handleBack() {
    setSelectedChange(null);
    setForceUpdate((n) => n + 1);
  }
  const header =
  <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-4 sm:px-6 py-4 transition-colors">
      <div className="flex items-center justify-between max-w-5xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <ShieldCheckIcon className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-semibold text-slate-900 dark:text-white">
            Staff Acknowledgement Tracker
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <button
          onClick={onToggleDarkMode}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          aria-label="Toggle dark mode">
          
            {darkMode ?
          <SunIcon className="w-4 h-4" /> :

          <MoonIcon className="w-4 h-4" />
          }
          </button>
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-slate-900 dark:text-white">
              {user.name}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Staff</p>
          </div>
          <button
          onClick={onLogout}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors p-1.5"
          aria-label="Sign out">
          
            <LogOutIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>;

  if (selectedChange) {
    return (
      <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-900 transition-colors">
        {header}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <ChangeDetail
            change={selectedChange}
            user={user}
            onBack={handleBack} />
          
        </div>
      </div>);

  }
  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-900 transition-colors">
      {header}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">
          My Changes
        </h2>

        {changes.length === 0 ?
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-12 text-center">
            <p className="text-slate-400">No changes assigned to you.</p>
          </div> :

        <div className="space-y-3">
            {changes.map((change) => {
            const creator = getUserById(change.createdBy);
            const ack = getAcknowledgementForUser(change.id, user.id);
            const queryStatus = getQueryStatusForStaff(change.id, user.id);
            const latestReminder = !ack ?
            getLatestReminderForUserChange(change.id, user.id) :
            undefined;
            return (
              <button
                key={change.id}
                onClick={() => setSelectedChange(change)}
                className={`w-full text-left bg-white dark:bg-slate-800 border rounded-xl p-5 hover:shadow-sm transition-all ${latestReminder ? 'border-amber-300 dark:border-amber-700 ring-1 ring-amber-200 dark:ring-amber-800/50' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'}`}>
                
                  {/* Reminder banner */}
                  {latestReminder &&
                <div className="flex items-center gap-2 mb-3 px-3 py-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                      <BellRingIcon className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                      <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
                        Reminder from{' '}
                        {getUserById(latestReminder.sentBy)?.name ?? 'Manager'}{' '}
                        — please acknowledge this change
                      </span>
                      <span className="text-[10px] text-amber-500 dark:text-amber-500 ml-auto flex-shrink-0">
                        {formatRelativeTime(latestReminder.timestamp)}
                      </span>
                    </div>
                }
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1.5">
                        {change.title}
                      </h3>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <UserIcon className="w-3.5 h-3.5" />
                          {creator?.name ?? 'Unknown'}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <CalendarIcon className="w-3.5 h-3.5" />
                          Effective {formatDate(change.effectiveDate)}
                        </span>
                      </div>
                      {queryStatus.totalQueries > 0 &&
                    <div className="flex flex-wrap gap-2 mt-2.5">
                          {queryStatus.answered > 0 &&
                      <span className="inline-flex items-center gap-1.5 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 px-2 py-0.5 rounded-full text-[11px] font-medium">
                              <MessageSquareDotIcon className="w-3 h-3" />
                              {queryStatus.answered === 1 ?
                        'Response received' :
                        `${queryStatus.answered} responses received`}
                            </span>
                      }
                          {queryStatus.unanswered > 0 &&
                      <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 px-2 py-0.5 rounded-full text-[11px] font-medium">
                              <MessageSquareIcon className="w-3 h-3" />
                              {queryStatus.unanswered === 1 ?
                        'Awaiting response' :
                        `${queryStatus.unanswered} awaiting response`}
                            </span>
                      }
                        </div>
                    }
                    </div>
                    <div className="flex-shrink-0">
                      {ack ?
                    <span className="inline-flex items-center gap-1.5 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 px-2.5 py-1 rounded-full text-xs font-medium">
                          <CheckCircle2Icon className="w-3.5 h-3.5" />{' '}
                          Acknowledged
                        </span> :

                    <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 px-2.5 py-1 rounded-full text-xs font-medium">
                          <ClockIcon className="w-3.5 h-3.5" /> Pending
                        </span>
                    }
                    </div>
                  </div>
                </button>);

          })}
          </div>
        }
      </div>
    </div>);

}
function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}
function formatRelativeTime(dateStr: string): string {
  const now = new Date().getTime();
  const then = new Date(dateStr).getTime();
  const diffMs = now - then;
  const diffMins = Math.floor(diffMs / (1000 * 60));
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}