import {
  User,
  Change,
  Acknowledgement,
  ChangeCategory,
  CategoryInfo,
  StaffPerformance,
  PredictiveAlert,
  Query,
  QueryResponse,
  Reminder } from
'../types';

const STORAGE_KEYS = {
  users: 'sat_users',
  nextUserId: 'sat_nextUserId',
  changes: 'sat_changes',
  acknowledgements: 'sat_acknowledgements',
  nextChangeId: 'sat_nextChangeId',
  nextAckId: 'sat_nextAckId',
  currentUser: 'sat_currentUser',
  darkMode: 'sat_darkMode',
  queries: 'sat_queries',
  nextQueryId: 'sat_nextQueryId',
  nextQueryResponseId: 'sat_nextQueryResponseId',
  reminders: 'sat_reminders',
  nextReminderId: 'sat_nextReminderId'
};

export const CHANGE_CATEGORIES: CategoryInfo[] = [
{
  value: 'policy',
  label: 'Policy',
  color: 'text-blue-700',
  bgColor: 'bg-blue-50',
  borderColor: 'border-blue-200',
  darkColor: 'dark:text-blue-400',
  darkBgColor: 'dark:bg-blue-900/20',
  darkBorderColor: 'dark:border-blue-800'
},
{
  value: 'procedure',
  label: 'Procedure',
  color: 'text-purple-700',
  bgColor: 'bg-purple-50',
  borderColor: 'border-purple-200',
  darkColor: 'dark:text-purple-400',
  darkBgColor: 'dark:bg-purple-900/20',
  darkBorderColor: 'dark:border-purple-800'
},
{
  value: 'security',
  label: 'Security',
  color: 'text-red-700',
  bgColor: 'bg-red-50',
  borderColor: 'border-red-200',
  darkColor: 'dark:text-red-400',
  darkBgColor: 'dark:bg-red-900/20',
  darkBorderColor: 'dark:border-red-800'
},
{
  value: 'compliance',
  label: 'Compliance',
  color: 'text-emerald-700',
  bgColor: 'bg-emerald-50',
  borderColor: 'border-emerald-200',
  darkColor: 'dark:text-emerald-400',
  darkBgColor: 'dark:bg-emerald-900/20',
  darkBorderColor: 'dark:border-emerald-800'
},
{
  value: 'hr',
  label: 'HR',
  color: 'text-pink-700',
  bgColor: 'bg-pink-50',
  borderColor: 'border-pink-200',
  darkColor: 'dark:text-pink-400',
  darkBgColor: 'dark:bg-pink-900/20',
  darkBorderColor: 'dark:border-pink-800'
},
{
  value: 'operations',
  label: 'Operations',
  color: 'text-amber-700',
  bgColor: 'bg-amber-50',
  borderColor: 'border-amber-200',
  darkColor: 'dark:text-amber-400',
  darkBgColor: 'dark:bg-amber-900/20',
  darkBorderColor: 'dark:border-amber-800'
},
{
  value: 'other',
  label: 'Other',
  color: 'text-slate-700',
  bgColor: 'bg-slate-100',
  borderColor: 'border-slate-200',
  darkColor: 'dark:text-slate-400',
  darkBgColor: 'dark:bg-slate-700',
  darkBorderColor: 'dark:border-slate-600'
}];


export function getChangeCategories(): CategoryInfo[] {
  return CHANGE_CATEGORIES;
}

export function getCategoryInfo(category: ChangeCategory): CategoryInfo {
  return (
    CHANGE_CATEGORIES.find((c) => c.value === category) ||
    CHANGE_CATEGORIES[CHANGE_CATEGORIES.length - 1]);

}

const defaultUsers: User[] = [
{
  id: 'u1',
  name: 'Sarah Mitchell',
  email: 'sarah@company.com',
  password: 'manager123',
  role: 'manager'
},
{
  id: 'u2',
  name: 'Mike Johnson',
  email: 'mike@company.com',
  password: 'staff123',
  role: 'staff'
},
{
  id: 'u3',
  name: 'Emma Wilson',
  email: 'emma@company.com',
  password: 'staff123',
  role: 'staff'
},
{
  id: 'u4',
  name: 'James Brown',
  email: 'james@company.com',
  password: 'staff123',
  role: 'staff'
},
{
  id: 'u5',
  name: 'Lisa Chen',
  email: 'lisa@company.com',
  password: 'staff123',
  role: 'staff'
},
{
  id: 'u6',
  name: 'Alex Turner',
  email: 'auditor@company.com',
  password: 'auditor123',
  role: 'auditor'
}];


const defaultChanges: Change[] = [
{
  id: 'c1',
  title: 'Updated Remote Work Policy',
  description:
  'Effective immediately, all employees are permitted to work remotely up to 3 days per week. Employees must coordinate with their direct manager to ensure adequate office coverage. Remote work days must be logged in the HR system by end of day Friday for the following week. VPN access is mandatory when working remotely, and all company security protocols must be followed on personal devices.',
  effectiveDate: '2026-02-01',
  deadline: '2026-02-10',
  category: 'policy',
  status: 'published',
  createdBy: 'u1',
  assignedTo: ['u2', 'u3', 'u4', 'u5'],
  createdAt: '2026-01-20T09:00:00Z'
},
{
  id: 'c2',
  title: 'New Expense Reporting Procedure',
  description:
  'All expense reports must now be submitted through the new ExpenseTrack portal within 14 days of the expense being incurred. Receipts over $25 must include itemized details. Manager approval is required for all expenses over $200. The previous paper-based system will be decommissioned on March 1st.',
  effectiveDate: '2026-03-01',
  deadline: '2026-03-10',
  category: 'procedure',
  status: 'published',
  createdBy: 'u1',
  assignedTo: ['u2', 'u3', 'u4'],
  createdAt: '2026-01-25T14:30:00Z'
},
{
  id: 'c3',
  title: 'Mandatory Security Training',
  description:
  'All staff are required to complete the annual cybersecurity awareness training module by March 15th. The training covers phishing identification, password management, data handling procedures, and incident reporting. Completion certificates must be forwarded to IT@company.com.',
  effectiveDate: '2026-03-15',
  deadline: '2026-03-01',
  category: 'security',
  status: 'published',
  createdBy: 'u1',
  assignedTo: ['u2', 'u3', 'u5'],
  createdAt: '2026-02-01T10:00:00Z'
},
{
  id: 'c4',
  title: 'Office Renovation Schedule (Draft)',
  description:
  'The 3rd floor will undergo renovation starting April 1st. Affected teams will be temporarily relocated to the 5th floor. Details on seating arrangements and access changes will follow.',
  effectiveDate: '2026-04-01',
  deadline: '2026-04-15',
  category: 'operations',
  status: 'draft',
  createdBy: 'u1',
  assignedTo: ['u2', 'u4'],
  createdAt: '2026-02-10T11:00:00Z'
},
{
  id: 'c5',
  title: 'Annual Leave Policy Update',
  description:
  'Starting Q2 2026, all employees will receive 2 additional personal days per year. Unused leave can now be carried over up to 5 days into the next fiscal year. All leave requests must be submitted at least 2 weeks in advance for periods exceeding 3 consecutive days.',
  effectiveDate: '2026-04-01',
  deadline: '2026-03-20',
  category: 'hr',
  status: 'published',
  createdBy: 'u1',
  assignedTo: ['u2', 'u3', 'u4', 'u5'],
  createdAt: '2026-02-12T08:00:00Z'
},
{
  id: 'c6',
  title: 'GDPR Data Handling Compliance Update',
  description:
  'All departments must review and update their data processing records by the deadline. Customer data retention policies have been revised — personal data must now be anonymized after 24 months of inactivity. Training materials are available on the compliance portal.',
  effectiveDate: '2026-03-01',
  deadline: '2026-02-20',
  category: 'compliance',
  status: 'published',
  createdBy: 'u1',
  assignedTo: ['u2', 'u3', 'u4', 'u5'],
  createdAt: '2026-02-05T13:00:00Z'
}];


const defaultAcknowledgements: Acknowledgement[] = [
{ id: 'a1', changeId: 'c1', userId: 'u2', timestamp: '2026-01-22T10:15:00Z' },
{ id: 'a2', changeId: 'c1', userId: 'u3', timestamp: '2026-01-23T08:45:00Z' },
{ id: 'a3', changeId: 'c2', userId: 'u2', timestamp: '2026-01-28T16:00:00Z' },
{ id: 'a4', changeId: 'c3', userId: 'u5', timestamp: '2026-02-05T09:30:00Z' },
{ id: 'a5', changeId: 'c5', userId: 'u2', timestamp: '2026-02-14T11:20:00Z' },
{ id: 'a6', changeId: 'c5', userId: 'u3', timestamp: '2026-02-15T09:00:00Z' },
{ id: 'a7', changeId: 'c6', userId: 'u2', timestamp: '2026-02-08T14:30:00Z' },
{ id: 'a8', changeId: 'c6', userId: 'u4', timestamp: '2026-02-10T10:00:00Z' },
{ id: 'a9', changeId: 'c1', userId: 'u4', timestamp: '2026-01-25T15:30:00Z' }];


function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) return JSON.parse(raw);
  } catch {

    /* corrupted */}
  return fallback;
}
function saveToStorage<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {

    /* full */}
}

let users: User[] = loadFromStorage(STORAGE_KEYS.users, defaultUsers);
let nextUserId: number = loadFromStorage(STORAGE_KEYS.nextUserId, 7);
let changes: Change[] = loadFromStorage(STORAGE_KEYS.changes, defaultChanges);
let acknowledgements: Acknowledgement[] = loadFromStorage(
  STORAGE_KEYS.acknowledgements,
  defaultAcknowledgements
);
let nextChangeId: number = loadFromStorage(STORAGE_KEYS.nextChangeId, 7);
let nextAckId: number = loadFromStorage(STORAGE_KEYS.nextAckId, 10);

const defaultQueries: Query[] = [
{
  id: 'q1',
  changeId: 'c1',
  userId: 'u2',
  message:
  'Does the 3-day remote work limit apply to part-time employees as well?',
  timestamp: '2026-01-22T09:00:00Z',
  responses: [
  {
    id: 'qr1',
    queryId: 'q1',
    userId: 'u1',
    message:
    'Yes, part-time employees follow the same 3-day limit, prorated to their scheduled days. So if you work 4 days, you can work remotely up to 2 days.',
    timestamp: '2026-01-22T11:30:00Z'
  }]

}];


let queries: Query[] = loadFromStorage(STORAGE_KEYS.queries, defaultQueries);
let nextQueryId: number = loadFromStorage(STORAGE_KEYS.nextQueryId, 2);
let nextQueryResponseId: number = loadFromStorage(
  STORAGE_KEYS.nextQueryResponseId,
  2
);

let reminders: Reminder[] = loadFromStorage(STORAGE_KEYS.reminders, []);
let nextReminderId: number = loadFromStorage(STORAGE_KEYS.nextReminderId, 1);

// --- Session ---
export function getLoggedInUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.currentUser);
    if (raw) {
      const stored = JSON.parse(raw) as User;
      return users.find((u) => u.id === stored.id) || null;
    }
  } catch {

    /* ignore */}
  return null;
}
export function setLoggedInUser(user: User): void {
  saveToStorage(STORAGE_KEYS.currentUser, user);
}
export function clearLoggedInUser(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.currentUser);
  } catch {

    /* ignore */}
}

// --- Dark mode ---
export function getDarkMode(): boolean {
  return loadFromStorage(STORAGE_KEYS.darkMode, false);
}
export function saveDarkMode(enabled: boolean): void {
  saveToStorage(STORAGE_KEYS.darkMode, enabled);
}

// --- Users ---
export function getUsers(): User[] {
  return [...users];
}
export function getStaffUsers(): User[] {
  return users.filter((u) => u.role === 'staff');
}
export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}
export function getUserByEmail(email: string): User | undefined {
  return users.find((u) => u.email === email);
}
export function authenticate(email: string, password: string): User | null {
  return users.find((u) => u.email === email && u.password === password) || null;
}

export function createUser(
userData: Omit<User, 'id'>)
: User | {error: string;} {
  const existing = users.find(
    (u) => u.email.toLowerCase() === userData.email.toLowerCase()
  );
  if (existing) return { error: 'A user with this email already exists.' };
  const newUser: User = { ...userData, id: `u${nextUserId++}` };
  users = [...users, newUser];
  saveToStorage(STORAGE_KEYS.users, users);
  saveToStorage(STORAGE_KEYS.nextUserId, nextUserId);
  return newUser;
}

export function updateUser(
userId: string,
userData: Partial<Omit<User, 'id'>>,
currentUserId: string)
: {success: true;user: User;} | {error: string;} {
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return { error: 'User not found.' };
  if (
  userId === currentUserId &&
  userData.role &&
  userData.role !== users[idx].role)

  return { error: 'You cannot change your own role.' };
  if (userData.email) {
    const duplicate = users.find(
      (u) =>
      u.id !== userId &&
      u.email.toLowerCase() === userData.email!.toLowerCase()
    );
    if (duplicate) return { error: 'A user with this email already exists.' };
  }
  const updated: User = { ...users[idx], ...userData };
  users = users.map((u) => u.id === userId ? updated : u);
  saveToStorage(STORAGE_KEYS.users, users);
  return { success: true, user: updated };
}

export function deleteUser(
userId: string,
currentUserId: string)
: {success: true;} | {error: string;} {
  if (userId === currentUserId)
  return { error: 'You cannot delete your own account.' };
  if (!users.find((u) => u.id === userId)) return { error: 'User not found.' };
  users = users.filter((u) => u.id !== userId);
  saveToStorage(STORAGE_KEYS.users, users);
  changes = changes.map((c) => ({
    ...c,
    assignedTo: c.assignedTo.filter((id) => id !== userId)
  }));
  saveToStorage(STORAGE_KEYS.changes, changes);
  acknowledgements = acknowledgements.filter((a) => a.userId !== userId);
  saveToStorage(STORAGE_KEYS.acknowledgements, acknowledgements);
  return { success: true };
}

// --- Changes ---
export function getChanges(): Change[] {
  return [...changes];
}
export function getPublishedChanges(): Change[] {
  return changes.filter((c) => c.status === 'published');
}
export function getDraftChanges(): Change[] {
  return changes.filter((c) => c.status === 'draft');
}
export function getChangeById(id: string): Change | undefined {
  return changes.find((c) => c.id === id);
}
export function getChangesForStaff(userId: string): Change[] {
  return changes.filter(
    (c) => c.status === 'published' && c.assignedTo.includes(userId)
  );
}

export function createChange(change: Omit<Change, 'id' | 'createdAt'>): Change {
  const newChange: Change = {
    ...change,
    id: `c${nextChangeId++}`,
    createdAt: new Date().toISOString()
  };
  changes = [...changes, newChange];
  saveToStorage(STORAGE_KEYS.changes, changes);
  saveToStorage(STORAGE_KEYS.nextChangeId, nextChangeId);
  return newChange;
}

export function updateChange(
changeId: string,
data: Partial<Omit<Change, 'id' | 'createdAt' | 'createdBy'>>)
: Change | {error: string;} {
  const idx = changes.findIndex((c) => c.id === changeId);
  if (idx === -1) return { error: 'Change not found.' };
  const updated: Change = { ...changes[idx], ...data };
  changes = changes.map((c) => c.id === changeId ? updated : c);
  saveToStorage(STORAGE_KEYS.changes, changes);
  return updated;
}

export function deleteChange(
changeId: string)
: {success: true;} | {error: string;} {
  if (!changes.find((c) => c.id === changeId))
  return { error: 'Change not found.' };
  changes = changes.filter((c) => c.id !== changeId);
  saveToStorage(STORAGE_KEYS.changes, changes);
  acknowledgements = acknowledgements.filter((a) => a.changeId !== changeId);
  saveToStorage(STORAGE_KEYS.acknowledgements, acknowledgements);
  return { success: true };
}

export function publishChange(changeId: string): Change | {error: string;} {
  const idx = changes.findIndex((c) => c.id === changeId);
  if (idx === -1) return { error: 'Change not found.' };
  if (changes[idx].status === 'published')
  return { error: 'Change is already published.' };
  const updated: Change = { ...changes[idx], status: 'published' };
  changes = changes.map((c) => c.id === changeId ? updated : c);
  saveToStorage(STORAGE_KEYS.changes, changes);
  return updated;
}

export function unpublishChange(changeId: string): Change | {error: string;} {
  const idx = changes.findIndex((c) => c.id === changeId);
  if (idx === -1) return { error: 'Change not found.' };
  if (changes[idx].status === 'draft')
  return { error: 'Change is already a draft.' };
  const updated: Change = { ...changes[idx], status: 'draft' };
  changes = changes.map((c) => c.id === changeId ? updated : c);
  saveToStorage(STORAGE_KEYS.changes, changes);
  return updated;
}

export function bulkPublishChanges(changeIds: string[]): {
  published: number;
  errors: string[];
} {
  let published = 0;
  const errors: string[] = [];
  changeIds.forEach((id) => {
    const result = publishChange(id);
    if ('error' in result) errors.push(`${id}: ${result.error}`);else
    published++;
  });
  return { published, errors };
}

export function bulkDeleteChanges(changeIds: string[]): {
  deleted: number;
  errors: string[];
} {
  let deleted = 0;
  const errors: string[] = [];
  changeIds.forEach((id) => {
    const result = deleteChange(id);
    if ('error' in result) errors.push(`${id}: ${result.error}`);else
    deleted++;
  });
  return { deleted, errors };
}

// --- Acknowledgements ---
export function getAcknowledgements(): Acknowledgement[] {
  return [...acknowledgements];
}
export function getAcknowledgementsForChange(
changeId: string)
: Acknowledgement[] {
  return acknowledgements.filter((a) => a.changeId === changeId);
}
export function getAcknowledgementForUser(
changeId: string,
userId: string)
: Acknowledgement | undefined {
  return acknowledgements.find(
    (a) => a.changeId === changeId && a.userId === userId
  );
}

export function addAcknowledgement(
changeId: string,
userId: string)
: Acknowledgement {
  const ack: Acknowledgement = {
    id: `a${nextAckId++}`,
    changeId,
    userId,
    timestamp: new Date().toISOString()
  };
  acknowledgements = [...acknowledgements, ack];
  saveToStorage(STORAGE_KEYS.acknowledgements, acknowledgements);
  saveToStorage(STORAGE_KEYS.nextAckId, nextAckId);
  return ack;
}

export function getAcknowledgementCount(changeId: string): {
  acknowledged: number;
  total: number;
} {
  const change = getChangeById(changeId);
  if (!change) return { acknowledged: 0, total: 0 };
  const acks = getAcknowledgementsForChange(changeId);
  return { acknowledged: acks.length, total: change.assignedTo.length };
}

// --- Deadline & Overdue ---
export function getDeadlineStatus(change: Change): {
  status: 'overdue' | 'approaching' | 'on_track' | 'completed';
  daysRemaining: number;
  label: string;
} {
  const count = getAcknowledgementCount(change.id);
  if (count.total > 0 && count.acknowledged === count.total)
  return { status: 'completed', daysRemaining: 0, label: 'Completed' };
  const now = new Date();
  const deadline = new Date(change.deadline + 'T23:59:59');
  const diffMs = deadline.getTime() - now.getTime();
  const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  if (daysRemaining < 0)
  return {
    status: 'overdue',
    daysRemaining,
    label: `${Math.abs(daysRemaining)}d overdue`
  };
  if (daysRemaining <= 3)
  return {
    status: 'approaching',
    daysRemaining,
    label: `${daysRemaining}d left`
  };
  return { status: 'on_track', daysRemaining, label: `${daysRemaining}d left` };
}

export function getOverdueChanges(): Change[] {
  return getPublishedChanges().filter(
    (c) => getDeadlineStatus(c).status === 'overdue'
  );
}

// --- Analytics ---
export function getStaffPerformance(userId: string): StaffPerformance {
  const user = getUserById(userId);
  const staffChanges = changes.filter(
    (c) => c.status === 'published' && c.assignedTo.includes(userId)
  );
  const staffAcks = acknowledgements.filter((a) => a.userId === userId);
  const ackChangeIds = new Set(staffAcks.map((a) => a.changeId));
  const totalAssigned = staffChanges.length;
  const acknowledged = staffAcks.length;
  const pending = totalAssigned - acknowledged;
  let overdue = 0;
  staffChanges.forEach((c) => {
    if (!ackChangeIds.has(c.id) && getDeadlineStatus(c).status === 'overdue')
    overdue++;
  });
  let totalResponseHours = 0,
    responseCount = 0;
  staffAcks.forEach((ack) => {
    const change = getChangeById(ack.changeId);
    if (change) {
      totalResponseHours +=
      (new Date(ack.timestamp).getTime() -
      new Date(change.createdAt).getTime()) / (
      1000 * 60 * 60);
      responseCount++;
    }
  });
  const avgResponseTimeHours =
  responseCount > 0 ? Math.round(totalResponseHours / responseCount) : 0;
  return {
    userId,
    name: user?.name ?? 'Unknown',
    email: user?.email ?? '',
    totalAssigned,
    acknowledged,
    pending,
    overdue,
    avgResponseTimeHours
  };
}

export function getAllStaffPerformance(): StaffPerformance[] {
  return getStaffUsers().
  map((u) => getStaffPerformance(u.id)).
  sort((a, b) => b.overdue - a.overdue);
}

export function getComplianceAnalytics() {
  const published = getPublishedChanges();
  const allAcks = getAcknowledgements();
  let totalAssigned = 0,
    totalAcknowledged = 0;
  published.forEach((c) => {
    const count = getAcknowledgementCount(c.id);
    totalAssigned += count.total;
    totalAcknowledged += count.acknowledged;
  });
  const overallCompletionRate =
  totalAssigned > 0 ?
  Math.round(totalAcknowledged / totalAssigned * 100) :
  0;
  let totalHours = 0,
    ackCount = 0;
  allAcks.forEach((ack) => {
    const change = getChangeById(ack.changeId);
    if (change) {
      totalHours +=
      (new Date(ack.timestamp).getTime() -
      new Date(change.createdAt).getTime()) / (
      1000 * 60 * 60);
      ackCount++;
    }
  });
  const categoryStats: Record<string, {total: number;acknowledged: number;}> =
  {};
  published.forEach((c) => {
    const cat = c.category || 'other';
    if (!categoryStats[cat]) categoryStats[cat] = { total: 0, acknowledged: 0 };
    const count = getAcknowledgementCount(c.id);
    categoryStats[cat].total += count.total;
    categoryStats[cat].acknowledged += count.acknowledged;
  });
  return {
    overallCompletionRate,
    totalChanges: published.length,
    totalAcknowledgements: allAcks.length,
    totalAssigned,
    totalAcknowledged,
    overdueCount: getOverdueChanges().length,
    averageResponseTimeHours:
    ackCount > 0 ? Math.round(totalHours / ackCount) : 0,
    categoryStats,
    staffPerformance: getAllStaffPerformance()
  };
}

export function getPredictiveAlerts(): PredictiveAlert[] {
  const alerts: PredictiveAlert[] = [];
  let alertId = 1;
  getOverdueChanges().forEach((c) => {
    const count = getAcknowledgementCount(c.id);
    const completionRate =
    count.total > 0 ? count.acknowledged / count.total : 0;
    if (completionRate === 0 && count.total > 0) {
      alerts.push({
        id: `pa${alertId++}`,
        type: 'overdue_critical',
        severity: 'critical',
        title: `No acknowledgements: "${c.title}"`,
        description: `This change is past its deadline and none of the ${count.total} assigned staff have acknowledged it. Immediate action required.`,
        relatedId: c.id,
        relatedType: 'change'
      });
    } else if (completionRate < 0.5) {
      alerts.push({
        id: `pa${alertId++}`,
        type: 'overdue_critical',
        severity: 'critical',
        title: `Critical: "${c.title}" is overdue`,
        description: `This change is past its deadline with only ${Math.round(completionRate * 100)}% acknowledged. ${count.total - count.acknowledged} of ${count.total} staff still pending.`,
        relatedId: c.id,
        relatedType: 'change'
      });
    } else {
      alerts.push({
        id: `pa${alertId++}`,
        type: 'overdue_critical',
        severity: 'warning',
        title: `Overdue: "${c.title}"`,
        description: `This change is past its deadline. ${count.total - count.acknowledged} of ${count.total} staff still pending.`,
        relatedId: c.id,
        relatedType: 'change'
      });
    }
  });
  getPublishedChanges().forEach((c) => {
    const ds = getDeadlineStatus(c);
    if (ds.status === 'approaching') {
      const count = getAcknowledgementCount(c.id);
      const completionRate =
      count.total > 0 ? count.acknowledged / count.total : 1;
      if (completionRate < 0.5) {
        alerts.push({
          id: `pa${alertId++}`,
          type: 'at_risk_deadline',
          severity: 'warning',
          title: `"${c.title}" may miss its deadline`,
          description: `Only ${Math.round(completionRate * 100)}% acknowledged with ${ds.daysRemaining} days remaining. ${count.total - count.acknowledged} staff still pending.`,
          relatedId: c.id,
          relatedType: 'change'
        });
      }
    }
  });
  getAllStaffPerformance().forEach((sp) => {
    if (sp.avgResponseTimeHours > 72 && sp.totalAssigned >= 2) {
      const parts = [`Average response time is ${sp.avgResponseTimeHours}h.`];
      if (sp.overdue > 0)
      parts.push(
        `${sp.overdue} overdue acknowledgement${sp.overdue !== 1 ? 's' : ''}.`
      );
      parts.push('Consider direct follow-up.');
      alerts.push({
        id: `pa${alertId++}`,
        type: 'slow_responder',
        severity: 'warning',
        title: `${sp.name} has slow response times`,
        description: parts.join(' '),
        relatedId: sp.userId,
        relatedType: 'user'
      });
    }
    if (sp.overdue >= 2) {
      alerts.push({
        id: `pa${alertId++}`,
        type: 'slow_responder',
        severity: 'critical',
        title: `${sp.name} has ${sp.overdue} overdue items`,
        description: `${sp.name} has multiple overdue acknowledgements.`,
        relatedId: sp.userId,
        relatedType: 'user'
      });
    }
  });
  const severityOrder = { critical: 0, warning: 1, info: 2 };
  alerts.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
  return alerts;
}

// --- Queries ---
export function getQueriesForChange(changeId: string): Query[] {
  return queries.filter((q) => q.changeId === changeId);
}
export function getQueriesForUser(userId: string): Query[] {
  return queries.filter((q) => q.userId === userId);
}

export function getQueryStatusForStaff(
changeId: string,
userId: string)
: {
  totalQueries: number;
  answered: number;
  unanswered: number;
  latestResponseTime: string | null;
} {
  const userQueries = queries.filter(
    (q) => q.changeId === changeId && q.userId === userId
  );
  if (userQueries.length === 0)
  return {
    totalQueries: 0,
    answered: 0,
    unanswered: 0,
    latestResponseTime: null
  };
  let answered = 0,
    unanswered = 0,
    latestResponseTime: string | null = null;
  userQueries.forEach((q) => {
    if (q.responses.length > 0) {
      answered++;
      const lastResp = q.responses[q.responses.length - 1];
      if (!latestResponseTime || lastResp.timestamp > latestResponseTime)
      latestResponseTime = lastResp.timestamp;
    } else {
      unanswered++;
    }
  });
  return {
    totalQueries: userQueries.length,
    answered,
    unanswered,
    latestResponseTime
  };
}

export function addQuery(
changeId: string,
userId: string,
message: string)
: Query {
  const newQuery: Query = {
    id: `q${nextQueryId++}`,
    changeId,
    userId,
    message,
    timestamp: new Date().toISOString(),
    responses: []
  };
  queries = [...queries, newQuery];
  saveToStorage(STORAGE_KEYS.queries, queries);
  saveToStorage(STORAGE_KEYS.nextQueryId, nextQueryId);
  return newQuery;
}

export function addQueryResponse(
queryId: string,
userId: string,
message: string)
: QueryResponse | {error: string;} {
  const qIdx = queries.findIndex((q) => q.id === queryId);
  if (qIdx === -1) return { error: 'Query not found.' };
  const response: QueryResponse = {
    id: `qr${nextQueryResponseId++}`,
    queryId,
    userId,
    message,
    timestamp: new Date().toISOString()
  };
  const updatedQuery: Query = {
    ...queries[qIdx],
    responses: [...queries[qIdx].responses, response]
  };
  queries = queries.map((q) => q.id === queryId ? updatedQuery : q);
  saveToStorage(STORAGE_KEYS.queries, queries);
  saveToStorage(STORAGE_KEYS.nextQueryResponseId, nextQueryResponseId);
  return response;
}

// --- Reminders ---
export function getRemindersForChange(changeId: string): Reminder[] {
  return reminders.filter((r) => r.changeId === changeId);
}
export function getRemindersForUser(userId: string): Reminder[] {
  return reminders.filter((r) => r.userId === userId);
}

export function getLatestReminderForUserChange(
changeId: string,
userId: string)
: Reminder | undefined {
  const userReminders = reminders.filter(
    (r) => r.changeId === changeId && r.userId === userId
  );
  if (userReminders.length === 0) return undefined;
  return userReminders.sort((a, b) => b.timestamp.localeCompare(a.timestamp))[0];
}

export function sendReminder(
changeId: string,
userId: string,
sentBy: string)
: Reminder {
  const change = getChangeById(changeId);
  const reminder: Reminder = {
    id: `rem${nextReminderId++}`,
    changeId,
    userId,
    sentBy,
    timestamp: new Date().toISOString(),
    message: `Reminder: Please acknowledge "${change?.title ?? 'change'}" at your earliest convenience.`
  };
  reminders = [...reminders, reminder];
  saveToStorage(STORAGE_KEYS.reminders, reminders);
  saveToStorage(STORAGE_KEYS.nextReminderId, nextReminderId);
  return reminder;
}

// --- Reset ---
export function resetAllData(): void {
  users = [...defaultUsers];
  changes = [...defaultChanges];
  acknowledgements = [...defaultAcknowledgements];
  queries = [...defaultQueries];
  reminders = [];
  nextUserId = 7;
  nextChangeId = 7;
  nextAckId = 10;
  nextQueryId = 2;
  nextQueryResponseId = 2;
  nextReminderId = 1;
  saveToStorage(STORAGE_KEYS.users, users);
  saveToStorage(STORAGE_KEYS.changes, changes);
  saveToStorage(STORAGE_KEYS.acknowledgements, acknowledgements);
  saveToStorage(STORAGE_KEYS.nextUserId, nextUserId);
  saveToStorage(STORAGE_KEYS.nextChangeId, nextChangeId);
  saveToStorage(STORAGE_KEYS.nextAckId, nextAckId);
  saveToStorage(STORAGE_KEYS.queries, queries);
  saveToStorage(STORAGE_KEYS.nextQueryId, nextQueryId);
  saveToStorage(STORAGE_KEYS.nextQueryResponseId, nextQueryResponseId);
  saveToStorage(STORAGE_KEYS.reminders, reminders);
  saveToStorage(STORAGE_KEYS.nextReminderId, nextReminderId);
}