import React, { useState } from 'react';
import {
  getUserById,
  getAcknowledgementForUser,
  getAcknowledgementsForChange,
  addAcknowledgement,
  getLatestReminderForUserChange } from
'../data/mockData';
import { Change, User } from '../types';
import {
  ArrowLeftIcon,
  CheckIcon,
  ClockIcon,
  CalendarIcon,
  UserIcon,
  CheckCircle2Icon,
  BellRingIcon } from
'lucide-react';
import { QueryThread } from './QueryThread';
interface ChangeDetailProps {
  change: Change;
  user: User;
  onBack: () => void;
}
export function ChangeDetail({ change, user, onBack }: ChangeDetailProps) {
  const [, setForceUpdate] = useState(0);
  const creator = getUserById(change.createdBy);
  const isStaff = user.role === 'staff';
  const existingAck = isStaff ?
  getAcknowledgementForUser(change.id, user.id) :
  undefined;
  const latestReminder =
  isStaff && !existingAck ?
  getLatestReminderForUserChange(change.id, user.id) :
  undefined;
  function handleAcknowledge() {
    addAcknowledgement(change.id, user.id);
    setForceUpdate((n) => n + 1);
  }
  const acks = getAcknowledgementsForChange(change.id);
  const ackMap = new Map(acks.map((a) => [a.userId, a]));
  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 mb-6 transition-colors">
        
        <ArrowLeftIcon className="w-4 h-4" /> Back
      </button>

      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 mb-6">
        {/* Reminder alert inside detail */}
        {latestReminder &&
        <div className="flex items-start gap-3 mb-5 px-4 py-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
            <BellRingIcon className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-amber-800 dark:text-amber-300">
                {getUserById(latestReminder.sentBy)?.name ?? 'Your manager'}{' '}
                sent you a reminder
              </p>
              <p className="text-xs text-amber-600 dark:text-amber-400 mt-0.5">
                {latestReminder.message} ·{' '}
                {formatDateTime(latestReminder.timestamp)}
              </p>
            </div>
          </div>
        }
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
          {change.title}
        </h2>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400 mb-5">
          <span className="inline-flex items-center gap-1.5">
            <UserIcon className="w-4 h-4" /> Posted by{' '}
            {creator?.name ?? 'Unknown'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarIcon className="w-4 h-4" /> Effective{' '}
            {formatDate(change.effectiveDate)}
          </span>
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
          {change.description}
        </p>
      </div>

      {isStaff &&
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
          {existingAck ?
        <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle2Icon className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-green-700 dark:text-green-400">
                  Acknowledged
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {formatDateTime(existingAck.timestamp)}
                </p>
              </div>
            </div> :

        <div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                Please confirm that you have read and understood this change.
              </p>
              <button
            onClick={handleAcknowledge}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 transition-colors">
            
                <CheckIcon className="w-4 h-4" /> I have read and understood
                this change
              </button>
            </div>
        }
        </div>
      }

      {!isStaff &&
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Staff Acknowledgements ({acks.length} / {change.assignedTo.length}
              )
            </h3>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                <th className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400">
                  Name
                </th>
                <th className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400">
                  Email
                </th>
                <th className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400">
                  Status
                </th>
                <th className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400">
                  Date / Time
                </th>
              </tr>
            </thead>
            <tbody>
              {change.assignedTo.map((userId) => {
              const staffUser = getUserById(userId);
              const ack = ackMap.get(userId);
              return (
                <tr
                  key={userId}
                  className="border-b border-slate-100 dark:border-slate-700 last:border-0">
                  
                    <td className="px-5 py-3.5 text-slate-900 dark:text-white font-medium">
                      {staffUser?.name ?? 'Unknown'}
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400">
                      {staffUser?.email}
                    </td>
                    <td className="px-5 py-3.5">
                      {ack ?
                    <span className="inline-flex items-center gap-1.5 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 px-2.5 py-1 rounded-full text-xs font-medium">
                          <CheckIcon className="w-3.5 h-3.5" /> Acknowledged
                        </span> :

                    <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 px-2.5 py-1 rounded-full text-xs font-medium">
                          <ClockIcon className="w-3.5 h-3.5" /> Pending
                        </span>
                    }
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400">
                      {ack ? formatDateTime(ack.timestamp) : '—'}
                    </td>
                  </tr>);

            })}
            </tbody>
          </table>
        </div>
      }

      {/* Query Thread — visible to all roles */}
      <QueryThread changeId={change.id} user={user} />
    </div>);

}
function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}
function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}