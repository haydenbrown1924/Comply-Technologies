
export enum ViewType {
  DASHBOARD = 'DASHBOARD',
  QUOTING = 'QUOTING',
  SCOPING = 'SCOPING',
  LABOR = 'LABOR',
  ASSETS = 'ASSETS',
  SCHEDULING = 'SCHEDULING',
  HAZARDS = 'HAZARDS',
  INCIDENTS = 'INCIDENTS',
  SHMS = 'SHMS',
  REPORTS = 'REPORTS',
  BUSINESS = 'BUSINESS',
  VENDORS = 'VENDORS',
  MATERIALS = 'MATERIALS',
  ADMIN_ANALYTICS = 'ADMIN_ANALYTICS',
  MY_TASKS = 'MY_TASKS'
}

export type JobStatus = 
  | 'INQUIRY' 
  | 'QUOTED' 
  | 'WON' 
  | 'SCOPED' 
  | 'ALLOCATED' 
  | 'WIP' 
  | 'COMPLETE' 
  | 'PAID' 
  | 'CLOSED';

export interface Job {
  id: string;
  title: string;
  client: string;
  status: JobStatus;
  value: number;
  date: string;
  type: string;
  description?: string;
  signedQuoteUrl?: string;
  assignedWorkers: string[];
  requiredDocs: string[]; // SHMS Doc IDs
  photos?: SafetyAttachment[];
  drawings?: SafetyAttachment[];
  wiringDiagrams?: SafetyAttachment[];
  materials?: { name: string; qty: string; unit: string }[];
}

export type UserRole = 'SAAS_OWNER' | 'COMPANY_ADMIN' | 'EMPLOYEE';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  companyId?: string;
  email: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'TASK' | 'COMPLIANCE' | 'SYSTEM';
}

export interface TaskAssignment {
  id: string;
  jobId: string;
  jobTitle: string;
  workerId: string;
  assignedDate: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  requiredDocs: {
    docId: string;
    title: string;
    signed: boolean;
    signedAt?: string;
  }[];
}

export interface Business {
  id: string;
  name: string;
  sector: string;
  workerCount: number;
  status: 'Active' | 'Pending' | 'Suspended';
  tier: 'Basic' | 'Professional' | 'Enterprise';
  enabledFeatures: ViewType[];
}

export interface Asset {
  id: string;
  name: string;
  type: string;
  totalLifeHours: number;
  usedHours: number;
  nominalValue: number;
  maintenanceDue: string;
  purchaseDate: string;
  oemManual?: SafetyAttachment;
  qrCode?: string;
}

export interface Qualification {
  id: string;
  name: string;
  issuedDate: string;
  expiryDate: string;
  documentUrl?: string;
  status: 'Valid' | 'Expiring' | 'Expired';
}

export interface Worker {
  id: string;
  name: string;
  role: string;
  status: 'On-site' | 'Available' | 'Offline';
  qualifications: Qualification[];
  tasksAssigned: number;
  userId: string;
}

export interface SafetyAction {
  id: string;
  description: string;
  assignedTo: string;
  dueDate: string;
  status: 'Pending' | 'Completed';
}

export interface SafetyAttachment {
  id: string;
  name: string;
  size: string;
  type: string;
  url: string;
  thumbnailUrl?: string;
}

export interface SafetyReport {
  id: string;
  type: string; 
  title: string;
  date: string;
  time: string;
  location: string;
  involvedWorker?: string; 
  summary: string;
  immediateActions: string;
  reportable: boolean;
  consequence: number; 
  likelihood: number; 
  status: 'Open' | 'Investigating' | 'Resolved';
  actions: SafetyAction[];
  attachments?: SafetyAttachment[];
}

export interface Vendor {
  id: string;
  name: string;
  abn: string;
  category: string;
  insuranceStatus: 'Valid' | 'Review Required' | 'Expired';
  smsStatus: 'Compliant' | 'Pending';
  contact: string;
}

export interface Material {
  id: string;
  name: string;
  vendorId: string;
  vendorName: string;
  category: string;
  price: number;
  unit: string;
  lastUpdated: string;
  entryType: 'Vendor-Led' | 'Custom-Override';
}

export interface Incident {
  id: string;
  type: string;
  severity: 'Low' | 'Medium' | 'High';
  title: string;
  description: string;
  reportedBy: string;
  date: string;
  status: 'Open' | 'Investigating' | 'Resolved';
}

export interface InjuryAction {
  id: string;
  description: string;
  assignedTo: string;
  dueDate: string;
  status: 'Pending' | 'Completed';
}

export interface Injury {
  id: string;
  workerName: string;
  date: string;
  time: string;
  location: string;
  type: string;
  summary: string;
  immediateActions: string;
  reportable: boolean;
  consequence: number;
  likelihood: number;
  returnToWorkStatus: 'Light Duties' | 'Offline' | 'Fit for Work';
  nextAssessment: string;
  actions: InjuryAction[];
}
