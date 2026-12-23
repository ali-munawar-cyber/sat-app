import React, { useMemo, useState } from 'react';
import {
  getChanges,
  getPublishedChanges,
  getAcknowledgementCount,
  getUserById,
  getAcknowledgementsForChange,
  getStaffUsers,
  updateChange,
  deleteChange,
  publishChange,
  unpublishChange,
  getDeadlineStatus,
  getCategoryInfo,
  bulkPublishChanges,
  bulkDeleteChanges,
  getLatestReminderForUserChange,
  sendReminder,
  getQueriesForChange,
  CHANGE_CATEGORIES } from
'../data/mockData';
import { Change, User, ChangeCategory } from '../types';
import {
  ArrowLeftIcon,
  CheckIcon,
  ClockIcon,
  SearchIcon,
  PencilIcon,
  Trash2Icon,
  SendIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  AlertTriangleIcon,
  TimerIcon,
  CheckCircle2Icon,
  XIcon,
  ArchiveRestoreIcon,
  BellRingIcon,
  MessageSquareIcon } from
'lucide-react';
import { toast } from 'sonner';
import { QueryThread } from './QueryThread';
interface ChangesTableProps {
  user: User;
}
type SortField =
'title' |
'status' |
'effectiveDate' |
'assigned' |
'acknowledged' |
'category' |
'deadline';
type SortDir = 'asc' | 'desc';
const PAGE_SIZE = 10;
export function ChangesTable({ user }: ChangesTableProps) {
  const [selectedChange, setSelectedChange] = useState<Change | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('effectiveDate');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [categoryFilter, setCategoryFilter] = useState<ChangeCategory | 'all'>(
    'all'
  );
  const [, setForceUpdate] = useState(0);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  // Edit state
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editEffectiveDate, setEditEffectiveDate] = useState('');
  const [editDeadline, setEditDeadline] = useState('');
  const [editCategory, setEditCategory] = useState<ChangeCategory>('policy');
  const [editStatus, setEditStatus] = useState<'draft' | 'published'>('draft');
  const [editAssignedTo, setEditAssignedTo] = useState<string[]>([]);
  const [editErrors, setEditErrors] = useState<Record<string, string>>({});
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmPublishId, setConfirmPublishId] = useState<string | null>(null);
  const [confirmUnpublishId, setConfirmUnpublishId] = useState<string | null>(
    null
  );
  const isAuditor = user.role === 'auditor';
  const isManager = user.role === 'manager';
  const changes = isAuditor ? getPublishedChanges() : getChanges();
  const staffUsers = getStaffUsers();
  const processedChanges = useMemo(() => {
    let filtered = changes;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter((c) => c.title.toLowerCase().includes(q));
    }
    if (categoryFilter !== 'all') {
      filtered = filtered.filter((c) => c.category === categoryFilter);
    }
    filtered.sort((a, b) => {
      let cmp = 0;
      switch (sortField) {
        case 'title':
          cmp = a.title.localeCompare(b.title);
          break;
        case 'status':
          cmp = a.status.localeCompare(b.status);
          break;
        case 'effectiveDate':
          cmp = a.effectiveDate.localeCompare(b.effectiveDate);
          break;
        case 'deadline':
          cmp = (a.deadline || '').localeCompare(b.deadline || '');
          break;
        case 'category':
          cmp = (a.category || '').localeCompare(b.category || '');
          break;
        case 'assigned':
          cmp = a.assignedTo.length - b.assignedTo.length;
          break;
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
  }, [changes, searchQuery, sortField, sortDir, categoryFilter]);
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
  function toggleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }
  function toggleSelectAll() {
    if (selectedIds.size === pagedChanges.length) setSelectedIds(new Set());else
    setSelectedIds(new Set(pagedChanges.map((c) => c.id)));
  }
  function handleBulkPublish() {
    const draftIds = Array.from(selectedIds).filter(
      (id) => changes.find((c) => c.id === id)?.status === 'draft'
    );
    if (draftIds.length === 0) {
      toast.error('No draft changes selected.');
      return;
    }
    const result = bulkPublishChanges(draftIds);
    toast.success(`${result.published} change(s) published.`);
    setSelectedIds(new Set());
    setForceUpdate((n) => n + 1);
  }
  function handleBulkDelete() {
    if (selectedIds.size === 0) return;
    const result = bulkDeleteChanges(Array.from(selectedIds));
    toast.success(`${result.deleted} change(s) deleted.`);
    setSelectedIds(new Set());
    setForceUpdate((n) => n + 1);
  }
  function startEdit(change: Change) {
    setIsEditing(true);
    setEditTitle(change.title);
    setEditDescription(change.description);
    setEditEffectiveDate(change.effectiveDate);
    setEditDeadline(change.deadline || '');
    setEditCategory(change.category || 'other');
    setEditStatus(change.status);
    setEditAssignedTo([...change.assignedTo]);
    setEditErrors({});
  }
  function saveEdit() {
    if (!selectedChange) return;
    const errs: Record<string, string> = {};
    if (!editTitle.trim()) errs.title = 'Required.';
    if (!editDescription.trim()) errs.description = 'Required.';
    if (!editEffectiveDate) errs.effectiveDate = 'Required.';
    if (!editDeadline) errs.deadline = 'Required.';
    if (editAssignedTo.length === 0) errs.assignedTo = 'Required.';
    if (Object.keys(errs).length > 0) {
      setEditErrors(errs);
      return;
    }
    const result = updateChange(selectedChange.id, {
      title: editTitle.trim(),
      description: editDescription.trim(),
      effectiveDate: editEffectiveDate,
      deadline: editDeadline,
      category: editCategory,
      status: editStatus,
      assignedTo: editAssignedTo
    });
    if ('error' in result) {
      toast.error(result.error);
      return;
    }
    toast.success('Change updated.');
    setSelectedChange(result);
    setIsEditing(false);
    setForceUpdate((n) => n + 1);
  }
  function handleDelete(changeId: string) {
    const result = deleteChange(changeId);
    if ('error' in result) {
      toast.error(result.error);
      return;
    }
    toast.success('Change deleted.');
    setSelectedChange(null);
    setConfirmDeleteId(null);
    setForceUpdate((n) => n + 1);
  }
  function handlePublish(changeId: string) {
    const result = publishChange(changeId);
    if ('error' in result) {
      toast.error(result.error);
      return;
    }
    toast.success('Change published.');
    setSelectedChange(result);
    setConfirmPublishId(null);
    setForceUpdate((n) => n + 1);
  }
  function handleUnpublish(changeId: string) {
    const result = unpublishChange(changeId);
    if ('error' in result) {
      toast.error(result.error);
      return;
    }
    toast.success('Change reverted to draft.');
    setSelectedChange(result);
    setConfirmUnpublishId(null);
    setForceUpdate((n) => n + 1);
  }
  function handleSendReminder(changeId: string, userId: string) {
    const staffUser = getUserById(userId);
    sendReminder(changeId, userId, user.id);
    toast.success(`Reminder sent to ${staffUser?.name ?? 'staff member'}.`);
    setForceUpdate((n) => n + 1);
  }
  // ---- DETAIL VIEW ----
  if (selectedChange) {
    const freshChange =
    getChanges().find((c) => c.id === selectedChange.id) || selectedChange;
    const acks = getAcknowledgementsForChange(freshChange.id);
    const ackMap = new Map(acks.map((a) => [a.userId, a]));
    const creator = getUserById(freshChange.createdBy);
    const ds = freshChange.deadline ? getDeadlineStatus(freshChange) : null;
    const catInfo = getCategoryInfo(freshChange.category);
    const isPublished = freshChange.status === 'published';
    return (
      <div>
        <button
          onClick={() => {
            setSelectedChange(null);
            setIsEditing(false);
            setConfirmDeleteId(null);
            setConfirmPublishId(null);
            setConfirmUnpublishId(null);
          }}
          className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 mb-6 transition-colors">
          
          <ArrowLeftIcon className="w-4 h-4" /> Back to Changes
        </button>

        {isEditing && isManager ?
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 mb-6">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">
              Edit Change
            </h3>
            <div className="space-y-4 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Title
                </label>
                <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${editErrors.title ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
              
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Category
                  </label>
                  <select
                  value={editCategory}
                  onChange={(e) =>
                  setEditCategory(e.target.value as ChangeCategory)
                  }
                  className="w-full px-3.5 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
                  
                    {CHANGE_CATEGORIES.map((cat) =>
                  <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                  )}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Effective Date
                  </label>
                  <input
                  type="date"
                  value={editEffectiveDate}
                  onChange={(e) => setEditEffectiveDate(e.target.value)}
                  className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${editErrors.effectiveDate ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
                
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Deadline
                  </label>
                  <input
                  type="date"
                  value={editDeadline}
                  onChange={(e) => setEditDeadline(e.target.value)}
                  className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${editErrors.deadline ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
                
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Description
                </label>
                <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                rows={4}
                className={`w-full px-3.5 py-2.5 border rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-none ${editErrors.description ? 'border-red-400' : 'border-slate-300 dark:border-slate-600'}`} />
              
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Assign to Staff
                </label>
                <div className="border border-slate-200 dark:border-slate-600 rounded-lg divide-y divide-slate-100 dark:divide-slate-700 max-h-48 overflow-y-auto">
                  {staffUsers.map((staff) =>
                <label
                  key={staff.id}
                  className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                  
                      <input
                    type="checkbox"
                    checked={editAssignedTo.includes(staff.id)}
                    onChange={() =>
                    setEditAssignedTo((prev) =>
                    prev.includes(staff.id) ?
                    prev.filter((id) => id !== staff.id) :
                    [...prev, staff.id]
                    )
                    }
                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                  
                      <span className="text-sm text-slate-900 dark:text-white font-medium">
                        {staff.name}
                      </span>
                      <span className="text-sm text-slate-400 ml-1">
                        {staff.email}
                      </span>
                    </label>
                )}
                </div>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <button
                onClick={saveEdit}
                className="bg-slate-800 dark:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-700 dark:hover:bg-blue-700 transition-colors">
                
                  Save Changes
                </button>
                <button
                onClick={() => {
                  setIsEditing(false);
                  setEditErrors({});
                }}
                className="text-sm text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 font-medium transition-colors">
                
                  Cancel
                </button>
              </div>
            </div>
          </div> :

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {freshChange.title}
                  </h2>
                  <span
                  className={`inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-full border ${catInfo.color} ${catInfo.bgColor} ${catInfo.borderColor} ${catInfo.darkColor} ${catInfo.darkBgColor} ${catInfo.darkBorderColor}`}>
                  
                    {catInfo.label}
                  </span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Created by {creator?.name ?? 'Unknown'} · Effective{' '}
                  {formatDate(freshChange.effectiveDate)}
                  {freshChange.deadline &&
                <> · Deadline {formatDate(freshChange.deadline)}</>
                }
                </p>
              </div>
              <div className="flex items-center gap-2">
                {ds && <DeadlineBadge status={ds.status} label={ds.label} />}
                <StatusBadge status={freshChange.status} />
              </div>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
              {freshChange.description}
            </p>
            {isManager &&
          <div className="flex flex-wrap items-center gap-2 mt-5 pt-5 border-t border-slate-200 dark:border-slate-700">
                <button
              onClick={() => startEdit(freshChange)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
              
                  <PencilIcon className="w-3.5 h-3.5" /> Edit
                </button>

                {/* Publish (for drafts) */}
                {freshChange.status === 'draft' && (
            confirmPublishId === freshChange.id ?
            <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg px-3.5 py-2">
                      <span className="text-xs text-blue-700 dark:text-blue-400">
                        Publish?
                      </span>
                      <button
                onClick={() => handlePublish(freshChange.id)}
                className="text-xs font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-800 transition-colors">
                
                        Confirm
                      </button>
                      <button
                onClick={() => setConfirmPublishId(null)}
                className="text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors">
                
                        Cancel
                      </button>
                    </div> :

            <button
              onClick={() => setConfirmPublishId(freshChange.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors">
              
                      <SendIcon className="w-3.5 h-3.5" /> Publish
                    </button>)
            }

                {/* Revert to Draft (for published) */}
                {freshChange.status === 'published' && (
            confirmUnpublishId === freshChange.id ?
            <div className="inline-flex items-center gap-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg px-3.5 py-2">
                      <span className="text-xs text-amber-700 dark:text-amber-400">
                        Revert to draft? Staff will no longer see this change.
                      </span>
                      <button
                onClick={() => handleUnpublish(freshChange.id)}
                className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:text-amber-800 transition-colors">
                
                        Confirm
                      </button>
                      <button
                onClick={() => setConfirmUnpublishId(null)}
                className="text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors">
                
                        Cancel
                      </button>
                    </div> :

            <button
              onClick={() => setConfirmUnpublishId(freshChange.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors">
              
                      <ArchiveRestoreIcon className="w-3.5 h-3.5" /> Revert to
                      Draft
                    </button>)
            }

                {/* Delete */}
                {confirmDeleteId === freshChange.id ?
            <div className="inline-flex items-center gap-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg px-3.5 py-2">
                    <span className="text-xs text-red-700 dark:text-red-400">
                      Delete permanently?
                    </span>
                    <button
                onClick={() => handleDelete(freshChange.id)}
                className="text-xs font-semibold text-red-700 dark:text-red-400 hover:text-red-800 transition-colors">
                
                      Confirm
                    </button>
                    <button
                onClick={() => setConfirmDeleteId(null)}
                className="text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors">
                
                      Cancel
                    </button>
                  </div> :

            <button
              onClick={() => setConfirmDeleteId(freshChange.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">
              
                    <Trash2Icon className="w-3.5 h-3.5" /> Delete
                  </button>
            }
              </div>
          }
          </div>
        }

        {/* Assigned Staff Table */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-700">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Assigned Staff ({freshChange.assignedTo.length})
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
                {isManager && isPublished &&
                <th className="text-right px-5 py-3 font-medium text-slate-600 dark:text-slate-400">
                    Action
                  </th>
                }
              </tr>
            </thead>
            <tbody>
              {freshChange.assignedTo.map((userId) => {
                const staffUser = getUserById(userId);
                const ack = ackMap.get(userId);
                const isPending = !ack;
                const showReminder =
                isManager &&
                isPublished &&
                isPending &&
                ds && (
                ds.status === 'overdue' || ds.status === 'approaching');
                const lastReminder = showReminder ?
                getLatestReminderForUserChange(freshChange.id, userId) :
                undefined;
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
                    {isManager && isPublished &&
                    <td className="px-5 py-3.5 text-right">
                        {showReminder ?
                      <div className="inline-flex flex-col items-end gap-1">
                            <button
                          onClick={() =>
                          handleSendReminder(freshChange.id, userId)
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
                          
                              <BellRingIcon className="w-3 h-3" />
                              {lastReminder ? 'Resend' : 'Send Reminder'}
                            </button>
                            {lastReminder &&
                        <span className="text-[10px] text-slate-400">
                                Last sent{' '}
                                {formatDateTime(lastReminder.timestamp)}
                              </span>
                        }
                          </div> :
                      isPending ?
                      <span className="text-xs text-slate-400">—</span> :
                      null}
                      </td>
                    }
                  </tr>);

              })}
            </tbody>
          </table>
        </div>

        {/* Query Thread */}
        <QueryThread changeId={freshChange.id} user={user} />
      </div>);

  }
  // ---- TABLE VIEW ----
  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">
        {isAuditor ? 'Published Changes' : 'All Changes'}
      </h2>

      {/* Bulk action bar */}
      {isManager && selectedIds.size > 0 &&
      <div className="mb-4 flex items-center gap-3 bg-slate-800 dark:bg-blue-900 text-white rounded-xl px-5 py-3">
          <span className="text-sm font-medium">
            {selectedIds.size} selected
          </span>
          <button
          onClick={handleBulkPublish}
          className="text-xs font-medium bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg transition-colors">
          
            Publish All
          </button>
          <button
          onClick={handleBulkDelete}
          className="text-xs font-medium bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-lg transition-colors">
          
            Delete All
          </button>
          <button
          onClick={() => setSelectedIds(new Set())}
          className="ml-auto text-slate-300 hover:text-white transition-colors">
          
            <XIcon className="w-4 h-4" />
          </button>
        </div>
      }

      {/* Filters */}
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
        <select
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value as ChangeCategory | 'all');
            setCurrentPage(1);
          }}
          className="px-3 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
          
          <option value="all">All Categories</option>
          {CHANGE_CATEGORIES.map((cat) =>
          <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          )}
        </select>
      </div>

      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                {isManager &&
                <th className="px-3 py-3 w-10">
                    <input
                    type="checkbox"
                    checked={
                    pagedChanges.length > 0 &&
                    selectedIds.size === pagedChanges.length
                    }
                    onChange={toggleSelectAll}
                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                  
                  </th>
                }
                <th
                  className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                  onClick={() => handleSort('title')}>
                  
                  <span className="inline-flex items-center gap-1">
                    Title <SortIcon field="title" />
                  </span>
                </th>
                <th
                  className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                  onClick={() => handleSort('category')}>
                  
                  <span className="inline-flex items-center gap-1">
                    Category <SortIcon field="category" />
                  </span>
                </th>
                <th
                  className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                  onClick={() => handleSort('status')}>
                  
                  <span className="inline-flex items-center gap-1">
                    Status <SortIcon field="status" />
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
                  className="text-center px-5 py-3 font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                  onClick={() => handleSort('acknowledged')}>
                  
                  <span className="inline-flex items-center gap-1">
                    Ack'd <SortIcon field="acknowledged" />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {pagedChanges.length === 0 ?
              <tr>
                  <td
                  colSpan={isManager ? 7 : 6}
                  className="px-5 py-12 text-center text-slate-400">
                  
                    No changes found.
                  </td>
                </tr> :

              pagedChanges.map((change) => {
                const count = getAcknowledgementCount(change.id);
                const catInfo = getCategoryInfo(change.category);
                const ds =
                change.status === 'published' && change.deadline ?
                getDeadlineStatus(change) :
                null;
                return (
                  <tr
                    key={change.id}
                    className="border-b border-slate-100 dark:border-slate-700 last:border-0 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    
                      {isManager &&
                    <td
                      className="px-3 py-3.5 w-10"
                      onClick={(e) => e.stopPropagation()}>
                      
                          <input
                        type="checkbox"
                        checked={selectedIds.has(change.id)}
                        onChange={() => toggleSelect(change.id)}
                        className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                      
                        </td>
                    }
                      <td
                      className="px-5 py-3.5 text-slate-900 dark:text-white font-medium"
                      onClick={() => setSelectedChange(change)}>
                      
                        {change.title}
                      </td>
                      <td
                      className="px-5 py-3.5"
                      onClick={() => setSelectedChange(change)}>
                      
                        <span
                        className={`inline-flex items-center text-[10px] font-medium px-1.5 py-0.5 rounded border ${catInfo.color} ${catInfo.bgColor} ${catInfo.borderColor} ${catInfo.darkColor} ${catInfo.darkBgColor} ${catInfo.darkBorderColor}`}>
                        
                          {catInfo.label}
                        </span>
                      </td>
                      <td
                      className="px-5 py-3.5"
                      onClick={() => setSelectedChange(change)}>
                      
                        <StatusBadge status={change.status} />
                      </td>
                      <td
                      className="px-5 py-3.5 whitespace-nowrap"
                      onClick={() => setSelectedChange(change)}>
                      
                        {ds ?
                      <DeadlineBadge status={ds.status} label={ds.label} /> :

                      <span className="text-slate-400 text-xs">
                            {change.deadline ?
                        formatDate(change.deadline) :
                        '—'}
                          </span>
                      }
                      </td>
                      <td
                      className="px-5 py-3.5 text-center text-slate-600 dark:text-slate-400"
                      onClick={() => setSelectedChange(change)}>
                      
                        <div className="flex items-center justify-center gap-2">
                          <span>
                            {count.acknowledged}/{count.total}
                          </span>
                          {(() => {
                          const queryCount = getQueriesForChange(
                            change.id
                          ).length;
                          if (queryCount > 0) {
                            return (
                              <span
                                className="inline-flex items-center gap-0.5 text-[10px] font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 px-1.5 py-0.5 rounded-full"
                                title={`${queryCount} question${queryCount !== 1 ? 's' : ''}`}>
                                
                                  <MessageSquareIcon className="w-2.5 h-2.5" />
                                  {queryCount}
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
      <div className="flex items-center justify-between mt-4 px-1">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Page {safePage} of {totalPages}
          </p>
          <div className="flex items-center gap-1">
            <button
            onClick={() => setCurrentPage(Math.max(1, safePage - 1))}
            disabled={safePage <= 1}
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
            onClick={() => setCurrentPage(p)}
            className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${p === safePage ? 'bg-slate-800 dark:bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
            
                {p}
              </button>
          )}
            <button
            onClick={() => setCurrentPage(Math.min(totalPages, safePage + 1))}
            disabled={safePage >= totalPages}
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
            
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      }
    </div>);

}
function StatusBadge({ status }: {status: string;}) {
  return status === 'published' ?
  <span className="inline-flex items-center text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 px-2.5 py-1 rounded-full text-xs font-medium">
      Published
    </span> :

  <span className="inline-flex items-center text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 px-2.5 py-1 rounded-full text-xs font-medium">
      Draft
    </span>;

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