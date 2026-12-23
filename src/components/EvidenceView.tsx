import React, {
  useEffect,
  useMemo,
  useState,
  useRef,
  Fragment,
  createElement } from
'react';
import {
  getPublishedChanges,
  getAcknowledgementsForChange,
  getUserById,
  getCategoryInfo,
  getRemindersForChange } from
'../data/mockData';
import { User, ChangeCategory } from '../types';
import {
  DownloadIcon,
  SearchIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PrinterIcon,
  FileTextIcon,
  BellRingIcon } from
'lucide-react';
interface EvidenceViewProps {
  user: User;
}
interface EvidenceRow {
  changeTitle: string;
  category: string;
  staffName: string;
  staffEmail: string;
  status: 'Acknowledged' | 'Pending' | 'Reminder Sent';
  timestamp: string | null;
  actionBy: string | null;
}
type SortField =
'changeTitle' |
'staffName' |
'staffEmail' |
'status' |
'timestamp' |
'category';
type SortDir = 'asc' | 'desc';
type StatusFilter = 'all' | 'Acknowledged' | 'Pending' | 'Reminder Sent';
const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
export function EvidenceView({ user }: EvidenceViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('changeTitle');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [printAll, setPrintAll] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);
  const publishedChanges = getPublishedChanges();
  const rows: EvidenceRow[] = [];
  publishedChanges.forEach((change) => {
    const acks = getAcknowledgementsForChange(change.id);
    const ackMap = new Map(acks.map((a) => [a.userId, a]));
    const changeReminders = getRemindersForChange(change.id);
    change.assignedTo.forEach((userId) => {
      const staffUser = getUserById(userId);
      const ack = ackMap.get(userId);
      rows.push({
        changeTitle: change.title,
        category: change.category || 'other',
        staffName: staffUser?.name ?? 'Unknown',
        staffEmail: staffUser?.email ?? '',
        status: ack ? 'Acknowledged' : 'Pending',
        timestamp: ack ? ack.timestamp : null,
        actionBy: null
      });
    });
    // Add reminder records
    changeReminders.forEach((reminder) => {
      const staffUser = getUserById(reminder.userId);
      const sentByUser = getUserById(reminder.sentBy);
      rows.push({
        changeTitle: change.title,
        category: change.category || 'other',
        staffName: staffUser?.name ?? 'Unknown',
        staffEmail: staffUser?.email ?? '',
        status: 'Reminder Sent',
        timestamp: reminder.timestamp,
        actionBy: sentByUser?.name ?? 'Manager'
      });
    });
  });
  const processedRows = useMemo(() => {
    let filtered = rows;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (r) =>
        r.changeTitle.toLowerCase().includes(q) ||
        r.staffName.toLowerCase().includes(q) ||
        r.staffEmail.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'all')
    filtered = filtered.filter((r) => r.status === statusFilter);
    if (dateFrom)
    filtered = filtered.filter((r) => r.timestamp && r.timestamp >= dateFrom);
    if (dateTo)
    filtered = filtered.filter(
      (r) => r.timestamp && r.timestamp <= dateTo + 'T23:59:59'
    );
    filtered.sort((a, b) => {
      let cmp = 0;
      switch (sortField) {
        case 'changeTitle':
          cmp = a.changeTitle.localeCompare(b.changeTitle);
          break;
        case 'category':
          cmp = a.category.localeCompare(b.category);
          break;
        case 'staffName':
          cmp = a.staffName.localeCompare(b.staffName);
          break;
        case 'staffEmail':
          cmp = a.staffEmail.localeCompare(b.staffEmail);
          break;
        case 'status':
          cmp = a.status.localeCompare(b.status);
          break;
        case 'timestamp':
          cmp = (a.timestamp ?? '').localeCompare(b.timestamp ?? '');
          break;
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return filtered;
  }, [rows, searchQuery, sortField, sortDir, statusFilter, dateFrom, dateTo]);
  const totalPages = Math.max(1, Math.ceil(processedRows.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const pagedRows = processedRows.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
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
  function exportCSV() {
    const headers = [
    'Change Title',
    'Category',
    'Staff Name',
    'Email',
    'Status',
    'Date / Time',
    'Action By'];

    const csvRows = [headers.join(',')];
    processedRows.forEach((row) => {
      csvRows.push(
        [
        `"${row.changeTitle}"`,
        `"${row.category}"`,
        `"${row.staffName}"`,
        `"${row.staffEmail}"`,
        `"${row.status}"`,
        row.timestamp ? formatDateTime(row.timestamp) : '',
        row.actionBy ? `"${row.actionBy}"` : ''].
        join(',')
      );
    });
    const blob = new Blob([csvRows.join('\n')], {
      type: 'text/csv'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `acknowledgement-evidence-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
  function handlePrintCurrentPage() {
    setPrintAll(false);
    setTimeout(() => window.print(), 100);
  }
  function handlePrintAllRecords() {
    setPrintAll(true);
    setTimeout(() => window.print(), 100);
  }
  // Reset printAll after printing
  useEffect(() => {
    function handleAfterPrint() {
      setPrintAll(false);
    }
    window.addEventListener('afterprint', handleAfterPrint);
    return () => window.removeEventListener('afterprint', handleAfterPrint);
  }, []);
  function handlePageSizeChange(newSize: number) {
    setPageSize(newSize);
    setCurrentPage(1);
  }
  function renderTableRows(rowsToRender: EvidenceRow[]) {
    return rowsToRender.map((row, i) => {
      const catInfo = getCategoryInfo(row.category as ChangeCategory);
      return (
        <tr
          key={i}
          className="border-b border-slate-100 dark:border-slate-700 last:border-0">
          
          <td className="px-5 py-3.5 text-slate-900 dark:text-white font-medium">
            {row.changeTitle}
          </td>
          <td className="px-5 py-3.5">
            <span
              className={`inline-flex items-center text-[10px] font-medium px-1.5 py-0.5 rounded border ${catInfo.color} ${catInfo.bgColor} ${catInfo.borderColor} ${catInfo.darkColor} ${catInfo.darkBgColor} ${catInfo.darkBorderColor}`}>
              
              {catInfo.label}
            </span>
          </td>
          <td className="px-5 py-3.5">
            <span className="text-slate-700 dark:text-slate-300">
              {row.staffName}
            </span>
            <span className="block text-xs text-slate-400">
              {row.staffEmail}
            </span>
          </td>
          <td className="px-5 py-3.5">
            {row.status === 'Acknowledged' ?
            <span className="inline-flex items-center text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 px-2.5 py-1 rounded-full text-xs font-medium">
                Acknowledged
              </span> :
            row.status === 'Reminder Sent' ?
            <span className="inline-flex items-center gap-1 text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 px-2.5 py-1 rounded-full text-xs font-medium">
                <BellRingIcon className="w-3 h-3" /> Reminder Sent
              </span> :

            <span className="inline-flex items-center text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 px-2.5 py-1 rounded-full text-xs font-medium">
                Pending
              </span>
            }
          </td>
          <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400">
            {row.timestamp ? formatDateTime(row.timestamp) : '—'}
          </td>
          <td className="px-5 py-3.5 text-slate-500 dark:text-slate-400">
            {row.actionBy ?
            <span className="text-xs text-slate-600 dark:text-slate-300">
                {row.actionBy}
              </span> :

            '—'
            }
          </td>
        </tr>);

    });
  }
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          Evidence Records
        </h2>
        <div className="flex items-center gap-2 print:hidden">
          <div className="relative group">
            <button className="inline-flex items-center gap-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
              <PrinterIcon className="w-4 h-4" /> Print
              <ChevronDownIcon className="w-3 h-3" />
            </button>
            <div className="absolute right-0 top-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg py-1 min-w-[180px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
              <button
                onClick={handlePrintCurrentPage}
                className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                
                Print Current Page
              </button>
              <button
                onClick={handlePrintAllRecords}
                className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                
                Print All Records ({processedRows.length})
              </button>
            </div>
          </div>
          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-2 bg-slate-800 dark:bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-700 dark:hover:bg-blue-700 transition-colors">
            
            <DownloadIcon className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-end gap-3 mb-4 print:hidden">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search records…"
            className="w-full pl-9 pr-3.5 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" />
          
        </div>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as StatusFilter);
            setCurrentPage(1);
          }}
          className="px-3 py-2.5 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
          
          <option value="all">All Status</option>
          <option value="Acknowledged">Acknowledged</option>
          <option value="Pending">Pending</option>
          <option value="Reminder Sent">Reminder Sent</option>
        </select>
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            From
          </label>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => {
              setDateFrom(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            To
          </label>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => {
              setDateTo(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-sm text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors" />
          
        </div>
      </div>

      {/* Main paginated table — hidden during "print all" */}
      <div className={printAll ? 'print:hidden' : ''}>
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
                  <th
                    className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                    onClick={() => handleSort('changeTitle')}>
                    
                    <span className="inline-flex items-center gap-1">
                      Change <SortIcon field="changeTitle" />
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
                    onClick={() => handleSort('staffName')}>
                    
                    <span className="inline-flex items-center gap-1">
                      Staff <SortIcon field="staffName" />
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
                    className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                    onClick={() => handleSort('timestamp')}>
                    
                    <span className="inline-flex items-center gap-1">
                      Date / Time <SortIcon field="timestamp" />
                    </span>
                  </th>
                  <th className="text-left px-5 py-3 font-medium text-slate-600 dark:text-slate-400">
                    Action By
                  </th>
                </tr>
              </thead>
              <tbody>
                {pagedRows.length === 0 ?
                <tr>
                    <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-slate-400">
                    
                      No records found.
                    </td>
                  </tr> :

                renderTableRows(pagedRows)
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Print-all table — only visible during print when printAll is true */}
      {printAll &&
      <div ref={printRef} className="hidden print:block">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Evidence Records — All Records
            </h2>
            <p className="text-sm text-slate-500">
              Generated on{' '}
              {new Date().toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}{' '}
              · {processedRows.length} records
            </p>
          </div>
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-300">
                <th className="text-left px-3 py-2 font-medium text-slate-700">
                  Change
                </th>
                <th className="text-left px-3 py-2 font-medium text-slate-700">
                  Category
                </th>
                <th className="text-left px-3 py-2 font-medium text-slate-700">
                  Staff
                </th>
                <th className="text-left px-3 py-2 font-medium text-slate-700">
                  Status
                </th>
                <th className="text-left px-3 py-2 font-medium text-slate-700">
                  Date / Time
                </th>
                <th className="text-left px-3 py-2 font-medium text-slate-700">
                  Action By
                </th>
              </tr>
            </thead>
            <tbody>
              {processedRows.map((row, i) =>
            <tr key={i} className="border-b border-slate-200">
                  <td className="px-3 py-2 text-slate-900">
                    {row.changeTitle}
                  </td>
                  <td className="px-3 py-2 text-slate-600">{row.category}</td>
                  <td className="px-3 py-2 text-slate-900">
                    {row.staffName}
                    <span className="block text-xs text-slate-500">
                      {row.staffEmail}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-slate-700">{row.status}</td>
                  <td className="px-3 py-2 text-slate-500">
                    {row.timestamp ? formatDateTime(row.timestamp) : '—'}
                  </td>
                  <td className="px-3 py-2 text-slate-500">
                    {row.actionBy ?? '—'}
                  </td>
                </tr>
            )}
            </tbody>
          </table>
        </div>
      }

      {/* Bottom bar: record count + page size + pagination */}
      <div className="flex flex-wrap items-center justify-between mt-4 px-1 gap-3 print:hidden">
        <div className="flex items-center gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {processedRows.length} record{processedRows.length !== 1 ? 's' : ''}
            {searchQuery.trim() || statusFilter !== 'all' || dateFrom || dateTo ?
            ` (filtered from ${rows.length} total)` :
            ''}{' '}
            · Page {safePage} of {totalPages}
          </p>
          <div className="flex items-center gap-1.5">
            <label className="text-xs text-slate-500 dark:text-slate-400">
              Show
            </label>
            <select
              value={pageSize}
              onChange={(e) => handlePageSizeChange(Number(e.target.value))}
              className="px-2 py-1 border border-slate-300 dark:border-slate-600 rounded-md text-xs text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors">
              
              {PAGE_SIZE_OPTIONS.map((size) =>
              <option key={size} value={size}>
                  {size}
                </option>
              )}
            </select>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              per page
            </span>
          </div>
        </div>
        {totalPages > 1 &&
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
          ).
          filter((p) => {
            // Show max 7 page buttons with ellipsis logic
            if (totalPages <= 7) return true;
            if (p === 1 || p === totalPages) return true;
            if (Math.abs(p - safePage) <= 1) return true;
            return false;
          }).
          map((p, idx, arr) => {
            const showEllipsis = idx > 0 && p - arr[idx - 1] > 1;
            return (
              <Fragment key={p}>
                    {showEllipsis &&
                <span className="w-8 h-8 flex items-center justify-center text-xs text-slate-400">
                        …
                      </span>
                }
                    <button
                  onClick={() => setCurrentPage(p)}
                  className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${p === safePage ? 'bg-slate-800 dark:bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
                  
                      {p}
                    </button>
                  </Fragment>);

          })}
            <button
            onClick={() => setCurrentPage(Math.min(totalPages, safePage + 1))}
            disabled={safePage >= totalPages}
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
            
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        }
      </div>
    </div>);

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