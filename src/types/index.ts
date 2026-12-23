export type Role = 'manager' | 'staff' | 'auditor';

export type ChangeStatus = 'draft' | 'published';

export type ChangeCategory =
'policy' |
'procedure' |
'security' |
'compliance' |
'hr' |
'operations' |
'other';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
}

export interface Change {
  id: string;
  title: string;
  description: string;
  effectiveDate: string;
  deadline: string;
  category: ChangeCategory;
  status: ChangeStatus;
  createdBy: string;
  assignedTo: string[];
  createdAt: string;
}

export interface Acknowledgement {
  id: string;
  changeId: string;
  userId: string;
  timestamp: string;
}

export interface StaffPerformance {
  userId: string;
  name: string;
  email: string;
  totalAssigned: number;
  acknowledged: number;
  pending: number;
  overdue: number;
  avgResponseTimeHours: number;
}

export interface PredictiveAlert {
  id: string;
  type:
  'slow_responder' |
  'at_risk_deadline' |
  'declining_velocity' |
  'overdue_critical';
  severity: 'info' | 'warning' | 'critical';
  title: string;
  description: string;
  relatedId: string;
  relatedType: 'user' | 'change';
}

export interface CategoryInfo {
  value: ChangeCategory;
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  darkColor: string;
  darkBgColor: string;
  darkBorderColor: string;
}

export interface Query {
  id: string;
  changeId: string;
  userId: string;
  message: string;
  timestamp: string;
  responses: QueryResponse[];
}

export interface QueryResponse {
  id: string;
  queryId: string;
  userId: string;
  message: string;
  timestamp: string;
}

export interface Reminder {
  id: string;
  changeId: string;
  userId: string;
  sentBy: string;
  timestamp: string;
  message: string;
}