import React, { useState } from 'react';
import {
  getQueriesForChange,
  addQuery,
  addQueryResponse,
  getUserById } from
'../data/mockData';
import { User } from '../types';
import {
  MessageSquareIcon,
  SendIcon,
  ShieldIcon,
  UserIcon,
  EyeIcon,
  CornerDownRightIcon } from
'lucide-react';
import { toast } from 'sonner';
interface QueryThreadProps {
  changeId: string;
  user: User;
}
export function QueryThread({ changeId, user }: QueryThreadProps) {
  const [newMessage, setNewMessage] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [, setForceUpdate] = useState(0);
  const queries = getQueriesForChange(changeId);
  const isStaff = user.role === 'staff';
  const isManager = user.role === 'manager';
  const isAuditor = user.role === 'auditor';
  function handleSubmitQuery() {
    if (!newMessage.trim()) return;
    addQuery(changeId, user.id, newMessage.trim());
    setNewMessage('');
    toast.success('Question posted.');
    setForceUpdate((n) => n + 1);
  }
  function handleSubmitResponse(queryId: string) {
    if (!replyMessage.trim()) return;
    const result = addQueryResponse(queryId, user.id, replyMessage.trim());
    if ('error' in result) {
      toast.error(result.error);
      return;
    }
    setReplyMessage('');
    setReplyingTo(null);
    toast.success('Response posted.');
    setForceUpdate((n) => n + 1);
  }
  function getRoleBadge(role: string) {
    switch (role) {
      case 'manager':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 px-1.5 py-0.5 rounded-full">
            <ShieldIcon className="w-2.5 h-2.5" /> Manager
          </span>);

      case 'auditor':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 px-1.5 py-0.5 rounded-full">
            <EyeIcon className="w-2.5 h-2.5" /> Auditor
          </span>);

      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 px-1.5 py-0.5 rounded-full">
            <UserIcon className="w-2.5 h-2.5" /> Staff
          </span>);

    }
  }
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden mt-6">
      <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <MessageSquareIcon className="w-4 h-4" /> Questions & Queries
          {queries.length > 0 &&
          <span className="text-xs font-normal text-slate-400">
              ({queries.length})
            </span>
          }
        </h3>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-700">
        {queries.length === 0 &&
        <div className="px-5 py-8 text-center">
            <MessageSquareIcon className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
            <p className="text-sm text-slate-400 dark:text-slate-500">
              No questions yet.
              {isStaff && ' Ask a question about this change below.'}
            </p>
          </div>
        }

        {queries.map((query) => {
          const queryUser = getUserById(query.userId);
          return (
            <div key={query.id} className="px-5 py-4">
              {/* Question */}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <UserIcon className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-sm font-medium text-slate-900 dark:text-white">
                      {queryUser?.name ?? 'Unknown'}
                    </span>
                    {getRoleBadge(queryUser?.role ?? 'staff')}
                    <span className="text-xs text-slate-400">
                      {formatDateTime(query.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {query.message}
                  </p>
                </div>
              </div>

              {/* Responses */}
              {query.responses.length > 0 &&
              <div className="ml-10 mt-3 space-y-3">
                  {query.responses.map((resp) => {
                  const respUser = getUserById(resp.userId);
                  return (
                    <div key={resp.id} className="flex items-start gap-3">
                        <CornerDownRightIcon className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 mt-1.5 flex-shrink-0" />
                        <div className="min-w-0 flex-1 bg-slate-50 dark:bg-slate-700/50 rounded-lg px-3.5 py-2.5">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="text-sm font-medium text-slate-900 dark:text-white">
                              {respUser?.name ?? 'Unknown'}
                            </span>
                            {getRoleBadge(respUser?.role ?? 'staff')}
                            <span className="text-xs text-slate-400">
                              {formatDateTime(resp.timestamp)}
                            </span>
                          </div>
                          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {resp.message}
                          </p>
                        </div>
                      </div>);

                })}
                </div>
              }

              {/* Reply button / form for manager */}
              {isManager &&
              <div className="ml-10 mt-2">
                  {replyingTo === query.id ?
                <div className="flex items-start gap-2">
                      <textarea
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    placeholder="Write your response…"
                    rows={2}
                    className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-none" />
                  
                      <div className="flex flex-col gap-1">
                        <button
                      onClick={() => handleSubmitResponse(query.id)}
                      disabled={!replyMessage.trim()}
                      className="px-3 py-2 bg-slate-800 dark:bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-slate-700 dark:hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                      
                          Reply
                        </button>
                        <button
                      onClick={() => {
                        setReplyingTo(null);
                        setReplyMessage('');
                      }}
                      className="text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 font-medium transition-colors">
                      
                          Cancel
                        </button>
                      </div>
                    </div> :

                <button
                  onClick={() => setReplyingTo(query.id)}
                  className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
                  
                      Reply
                    </button>
                }
                </div>
              }
            </div>);

        })}
      </div>

      {/* Post new question — staff and manager */}
      {(isStaff || isManager) &&
      <div className="px-5 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
            {isStaff ? 'Ask a question' : 'Post a message'}
          </label>
          <div className="flex items-start gap-2">
            <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder={
            isStaff ?
            'Type your question about this change…' :
            'Post a message or clarification…'
            }
            rows={2}
            className="flex-1 px-3.5 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-none" />
          
            <button
            onClick={handleSubmitQuery}
            disabled={!newMessage.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-800 dark:bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-slate-700 dark:hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
            
              <SendIcon className="w-3.5 h-3.5" /> Post
            </button>
          </div>
        </div>
      }

      {/* Auditor read-only notice */}
      {isAuditor &&
      <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-700 bg-amber-50 dark:bg-amber-900/10">
          <p className="text-xs text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
            <EyeIcon className="w-3.5 h-3.5" /> Read-only view — auditors cannot
            post questions or responses.
          </p>
        </div>
      }
    </div>);

}
function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}