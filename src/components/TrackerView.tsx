import React, { useMemo, useState } from 'react';
import {
  getChanges,
  getPublishedChanges,
  getDraftChanges,
  getAcknowledgementCount,
  getAcknowledgements,
  getUserById,
  getAcknowledgementsForChange,
  getDeadlineStatus,
  getCategoryInfo,
  getQueriesForChange } from
'../data/mockData';
import { Change, User } from '../types';
import {
  FileTextIcon,
  SendIcon,
  CheckCircle2Icon,
  BarChart3Icon,
  ArrowLeftIcon,
  CheckIcon,
  ClockIcon,
  SearchIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  AlertTriangleIcon,
  TimerIcon,
  PenLineIcon,
  MessageSquareIcon } from
'lucide-react';
interface TrackerViewProps {
  user: User;
}
type SortField =
'title' |
'effectiveDate' |
'progress' |
'acknowledged' |
'deadline';
type SortDir = 'asc' | 'desc';
type DeadlineFilter =
'all' |
'overdue' |
'approaching' |
'on_track' |
'completed';
const PAGE_SIZE = 5;
export function TrackerView({ user }: TrackerViewProps) {
  const [selectedChange, setSelectedChange] = useState<Change | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('effectiveDate');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [deadlineFilter, setDeadlineFilter] = useState<DeadlineFilter>('all');
  const allChanges = getChanges();
  const publishedChanges = getPublishedChanges();
  const draftChanges = getDraftChanges();
  const allAcks = getAcknowledgements();
  const totalAll = allChanges.length;
  const totalPublished = publishedChanges.length;
  const totalDraft = draftChanges.length;
  let totalAssigned = 0,
    totalAcknowledged = 0,
    overdueCount = 0;
  publishedChanges.forEach((c) => {
    const count = getAcknowledgementCount(c.id);
    totalAssigned += count.total;
    totalAcknowledged += count.acknowledged;
    if (getDeadlineStatus(c).status === 'overdue') overdueCount++;
  });
  const completionRate =
  totalAssigned > 0 ?
  Math.round(totalAcknowledged / totalAssigned * 100) :
  0;
  const processedChanges = useMemo(() => {
    let filtered = publishedChanges;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter((c) => c.title.toLowerCase().includes(q));
    }
    if (deadlineFilter !== 'all') {
      filtered = filtered.filter(
        (c) => getDeadlineStatus(c).status === deadlineFilter
      );
    }
    filtered.sort((a, b) => {
      let cmp = 0;
      switch (sortField) {
        case 'title':
          cmp = a.title.localeCompare(b.title);
          break;
        case 'effectiveDate':
          cmp = a.effectiveDate.localeCompare(b.effectiveDate);
          break;
        case 'deadline':
          cmp = a.deadline.localeCompare(b.deadline);
          break;
        case 'progress':{
            const pa = getAcknowledgementCount(a.id),
              pb = getAcknowledgementCount(b.id);
            cmp =
            (pa.total > 0 ? pa.acknowledged / pa.total : 0) - (
            pb.total > 0 ? pb.acknowledged / pb.total : 0);
            break;
          }
        case 'acknowledged':{
            const ca = getAcknowledgementCount(a.id),
              cb = getAcknowledgementCount(b.id);
            cmp = ca.acknowledged - cb.acknowledged;
            break;
          }
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return filtered;
  }, [publishedChanges, searchQuery, sortField, sortDir, deadlineFilter]);
  const totalPages = Math.max(1, Math.ceil(processedChanges.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pagedChanges = processedChanges.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );
  function handleSort(field: SortField) {
    if (sortField === field) setSortDir((d) => d === 'asc' ? 'desc' : 'asc');else
    {
      setSortField(field);
      setSortDir('asc');
    }
    setCurrentPage(1);
  }
  function SortIcon({ field }: {field: SortField;}) {
    if (sortField !== field)
    return (
      <ChevronUpIcon className="w-3 h-3 text-slate-300 dark:text-slate-600" />);

    return sortDir === 'asc' ?
    <ChevronUpIcon className="w-3 h-3 text-blue-500" /> :

    <ChevronDownIcon className="w-3 h-3 text-blue-500" />;

  }
  if (selectedChange) {
    const acks = getAcknowledgementsForChange(selectedChange.id);
    const ackMap = new Map(acks.map((a) => [a.userId, a]));
    const ds = getDeadlineStatus(selectedChange);
    const catInfo = getCategoryInfo(selectedChange.category);
    const detailQueries = getQueriesForChange(selectedChange.id);
    return (
      <div>
        <button
          onClick={() => setSelectedChange(null)}
          className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 mb-6 transition-colors">
          
          <ArrowLeftIcon className="w-4 h-4" /> Back to Tracker
        </button>
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              {selectedChange.title}
            </h2>
            <span
              className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full border ${catInfo.color} ${catInfo.bgColor} ${catInfo.borderColor} ${catInfo.darkColor} ${catInfo.darkBgColor} ${catInfo.darkBorderColor}`}>
              
              {catInfo.label}
            </span>
            <DeadlineBadge status={ds.status} label={ds.label} />
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Effective {formatDate(selectedChange.effectiveDate)} · Deadline{' '}
            {formatDate(selectedChange.deadline)} · Created by{' '}
            {getUserById(selectedChange.createdBy)?.name}
          </p>
        </div>
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                <th className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400">
                  Staff Member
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
              {selectedChange.assignedTo.map((userId) => {
                const staffUser = getUserById(userId);
                const ack = ackMap.get(userId);
                return (
                  <tr
                    key={userId}
                    className="border-b border-slate-100 dark:border-slate-700 last:border-0">
                    
                    <td className="px-5 py-3.5 text-slate-900 dark:text-white font-medium">
                      {staffUser?.name ?? 'Unknown'}
                      <span className="block text-xs text-slate-400 font-normal">
                        {staffUser?.email}
                      </span>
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
        {detailQueries.length > 0 &&
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden mt-6">
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquareIcon className="w-4 h-4" /> Questions & Queries{' '}
                <span className="text-xs font-normal text-slate-400">
                  ({detailQueries.length})
                </span>
              </h3>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-700">
              {detailQueries.map((query) => {
              const queryUser = getUserById(query.userId);
              return (
                <div key={query.id} className="px-5 py-4">
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <MessageSquareIcon className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="text-sm font-medium text-slate-900 dark:text-white">
                            {queryUser?.name ?? 'Unknown'}
                          </span>
                          <span className="inline-flex items-center text-[10px] font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 px-1.5 py-0.5 rounded-full">
                            Staff
                          </span>
                          <span className="text-xs text-slate-400">
                            {formatDateTime(query.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {query.message}
                        </p>
                        {query.responses.map((resp) => {
                        const respUser = getUserById(resp.userId);
                        return (
                          <div
                            key={resp.id}
                            className="mt-2 ml-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg px-3.5 py-2.5">
                            
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <span className="text-sm font-medium text-slate-900 dark:text-white">
                                  {respUser?.name ?? 'Unknown'}
                                </span>
                                <span className="inline-flex items-center text-[10px] font-medium text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 px-1.5 py-0.5 rounded-full">
                                  Manager
                                </span>
                                <span className="text-xs text-slate-400">
                                  {formatDateTime(resp.timestamp)}
                                </span>
                              </div>
                              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                {resp.message}
                              </p>
                            </div>);

                      })}
                      </div>
                    </div>
                  </div>);

            })}
            </div>
          </div>
        }
      </div>);

  }
  if (totalAll === 0) {
    return (
      <div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">
          Tracker Overview
        </h2>
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-16 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-slate-100 dark:bg-slate-700 rounded-xl mb-4">
            <FileTextIcon className="w-7 h-7 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
            No changes yet
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Create your first change to start tracking acknowledgements.
          </p>
        </div>
      </div>);

  }
  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">
        Tracker Overview
      </h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4 mb-8">
        <StatCard
          icon={
          <FileTextIcon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          }
          label="Total Changes"
          value={totalAll.toString()}
          bgColor="bg-slate-100 dark:bg-slate-700"
          subtext="Draft + published" />
        
        <StatCard
          icon={
          <PenLineIcon className="w-5 h-5 text-slate-500 dark:text-slate-400" />
          }
          label="Draft"
          value={totalDraft.toString()}
          bgColor="bg-slate-100 dark:bg-slate-700"
          subtext="Not yet visible" />
        
        <StatCard
          icon={
          <SendIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          }
          label="Published"
          value={totalPublished.toString()}
          bgColor="bg-blue-50 dark:bg-blue-900/30"
          subtext="Visible to staff" />
        
        <StatCard
          icon={
          <CheckCircle2Icon className="w-5 h-5 text-green-600 dark:text-green-400" />
          }
          label="Ack. Actions"
          value={totalAcknowledged.toString()}
          bgColor="bg-green-50 dark:bg-green-900/30"
          subtext={`${totalAcknowledged} of ${totalAssigned} staff actions`} />
        
        <StatCard
          icon={
          <BarChart3Icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          }
          label="Completion"
          value={`${completionRate}%`}
          bgColor="bg-indigo-50 dark:bg-indigo-900/30"
          subtext="Overall progress" />
        
        <StatCard
          icon={
          <AlertTriangleIcon className="w-5 h-5 text-red-600 dark:text-red-400" />
          }
          label="Overdue"
          value={overdueCount.toString()}
          bgColor="bg-red-50 dark:bg-red-900/30"
          subtext="Past deadline" />
        
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative max-w-xs flex-1 min-w-[200px]">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search changes…"
            className="w-full pl-9 pr-3.5 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" />
          
        </div>
        <div className="flex items-center gap-1">
          {(
          [
          'all',
          'overdue',
          'approaching',
          'on_track',
          'completed'] as
          DeadlineFilter[]).
          map((f) =>
          <button
            key={f}
            onClick={() => {
              setDeadlineFilter(f);
              setCurrentPage(1);
            }}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${deadlineFilter === f ? 'bg-slate-800 dark:bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'}`}>
            
              {f === 'all' ?
            'All' :
            f === 'on_track' ?
            'On Track' :
            f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
            Acknowledgement Progress
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                <th
                  className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                  onClick={() => handleSort('title')}>
                  
                  <span className="inline-flex items-center gap-1">
                    Change <SortIcon field="title" />
                  </span>
                </th>
                <th
                  className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none whitespace-nowrap"
                  onClick={() => handleSort('deadline')}>
                  
                  <span className="inline-flex items-center gap-1">
                    Deadline <SortIcon field="deadline" />
                  </span>
                </th>
                <th
                  className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                  onClick={() => handleSort('progress')}>
                  
                  <span className="inline-flex items-center gap-1">
                    Progress <SortIcon field="progress" />
                  </span>
                </th>
                <th
                  className="text-right px-5 py-3 font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                  onClick={() => handleSort('acknowledged')}>
                  
                  <span className="inline-flex items-center gap-1 justify-end">
                    Ack'd <SortIcon field="acknowledged" />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {pagedChanges.length === 0 ?
              <tr>
                  <td
                  colSpan={4}
                  className="px-5 py-12 text-center text-slate-400">
                  
                    No changes match your filters.
                  </td>
                </tr> :

              pagedChanges.map((change) => {
                const count = getAcknowledgementCount(change.id);
                const pct =
                count.total > 0 ?
                Math.round(count.acknowledged / count.total * 100) :
                0;
                const ds = getDeadlineStatus(change);
                const catInfo = getCategoryInfo(change.category);
                return (
                  <tr
                    key={change.id}
                    onClick={() => setSelectedChange(change)}
                    className="border-b border-slate-100 dark:border-slate-700 last:border-0 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="text-slate-900 dark:text-white font-medium">
                            {change.title}
                          </span>
                          <span
                          className={`inline-flex items-center text-[10px] font-medium px-1.5 py-0.5 rounded border ${catInfo.color} ${catInfo.bgColor} ${catInfo.borderColor} ${catInfo.darkColor} ${catInfo.darkBgColor} ${catInfo.darkBorderColor}`}>
                          
                            {catInfo.label}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <DeadlineBadge status={ds.status} label={ds.label} />
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden max-w-[120px]">
                            <div
                            className={`h-full rounded-full transition-all ${pct === 100 ? 'bg-green-500' : ds.status === 'overdue' ? 'bg-red-500' : 'bg-blue-500'}`}
                            style={{
                              width: `${pct}%`
                            }} />
                          
                          </div>
                          <span className="text-xs text-slate-500 dark:text-slate-400 w-8 text-right">
                            {pct}%
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-right text-slate-600 dark:text-slate-400">
                        <div className="flex items-center justify-end gap-2">
                          <span>
                            {count.acknowledged}/{count.total}
                          </span>
                          {(() => {
                          const qCount = getQueriesForChange(change.id).length;
                          if (qCount > 0) {
                            return (
                              <span
                                className="inline-flex items-center gap-0.5 text-[10px] font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 px-1.5 py-0.5 rounded-full"
                                title={`${qCount} question${qCount !== 1 ? 's' : ''}`}>
                                
                                  <MessageSquareIcon className="w-2.5 h-2.5" />
                                  {qCount}
                                </span>);

                          }
                          return null;
                        })()}
                        </div>
                      </td>
                    </tr>);

              })
              }
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 &&
      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={setCurrentPage} />

      }
    </div>);

}
function DeadlineBadge({ status, label }: {status: string;label: string;}) {
  const styles: Record<string, string> = {
    overdue:
    'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
    approaching:
    'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800',
    on_track:
    'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800',
    completed:
    'text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
  };
  const icons: Record<string, React.ReactNode> = {
    overdue: <AlertTriangleIcon className="w-3 h-3" />,
    approaching: <TimerIcon className="w-3 h-3" />,
    on_track: <CheckCircle2Icon className="w-3 h-3" />,
    completed: <CheckIcon className="w-3 h-3" />
  };
  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${styles[status] || styles.on_track}`}>
      
      {icons[status]} {label}
    </span>);

}
function StatCard({
  icon,
  label,
  value,
  bgColor,
  subtext






}: {icon: React.ReactNode;label: string;value: string;bgColor: string;subtext?: string;}) {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5">
      <div className="flex items-center gap-3 mb-3">
        <div
          className={`w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center`}>
          
          {icon}
        </div>
      </div>
      <p className="text-2xl font-semibold text-slate-900 dark:text-white">
        {value}
      </p>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
        {label}
      </p>
      {subtext &&
      <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
          {subtext}
        </p>
      }
    </div>);

}
export function Pagination({
  currentPage,
  totalPages,
  onPageChange




}: {currentPage: number;totalPages: number;onPageChange: (p: number) => void;}) {
  return (
    <div className="flex items-center justify-between mt-4 px-1">
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Page {currentPage} of {totalPages}
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
          
          <ChevronLeftIcon className="w-4 h-4" />
        </button>
        {Array.from(
          {
            length: totalPages
          },
          (_, i) => i + 1
        ).map((p) =>
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${p === currentPage ? 'bg-slate-800 dark:bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
          
            {p}
          </button>
        )}
        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
          
          <ChevronRightIcon className="w-4 h-4" />
        </button>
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
function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}