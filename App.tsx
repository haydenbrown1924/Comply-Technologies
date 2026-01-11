
// @google/genai guidelines: Use process.env.API_KEY for Gemini API.
import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, FileText, ClipboardCheck, Users, Wrench, Calendar,
  Bell, Search, Settings, Menu, X, ShieldAlert, Building2, ChevronDown,
  Truck, PackageSearch, BarChart3, Eye, BookOpenCheck, FilePieChart,
  LogOut, Briefcase
} from 'lucide-react';
import { ViewType, Business, User, AuthState, Notification, TaskAssignment, Job, JobStatus, SafetyReport } from './types';
import Dashboard from './components/Dashboard';
import QuotingPortal from './components/QuotingPortal';
import ScopingPortal from './components/ScopingPortal';
import LaborPortal from './components/LaborPortal';
import AssetRegister from './components/AssetRegister';
import SchedulingPortal from './components/SchedulingPortal';
import SafetyHazardPortal from './components/SafetyHazardPortal';
import IncidentPortal from './components/IncidentPortal';
import SHMSPortal from './components/SHMSPortal';
import ReportsPortal from './components/ReportsPortal';
import BusinessPortal from './components/BusinessPortal';
import VendorPortal from './components/VendorPortal';
import MaterialPortal from './components/MaterialPortal';
import AdminAnalytics from './components/AdminAnalytics';
import EmployeePortal from './components/EmployeePortal';
import Login from './components/Login';

const INITIAL_JOBS: Job[] = [
  { id: 'JOB-4921', title: 'Apex Tower Concrete Pour', client: 'Apex Construction', status: 'QUOTED', value: 12500, date: '2023-10-24', type: 'Concreting', assignedWorkers: [], requiredDocs: [] },
  { id: 'JOB-4922', title: 'City Park Lighting Install', client: 'City Council', status: 'INQUIRY', value: 4200, date: '2023-10-25', type: 'Electrical', assignedWorkers: [], requiredDocs: [] },
  { id: 'JOB-4923', title: 'Residential Complex Rewire', client: 'Green Homes Ltd', status: 'COMPLETE', value: 28400, date: '2023-10-22', type: 'Electrical', assignedWorkers: ['EMP-01'], requiredDocs: ['SHMS-001'] },
  { id: 'JOB-9901', title: 'Harbor Bridge Maintenance', client: 'Port Authority', status: 'ALLOCATED', value: 95000, date: '2023-11-01', type: 'Infrastructure', assignedWorkers: ['EMP-01', 'EMP-02'], requiredDocs: ['SHMS-001', 'SWI-88'] },
];

const INITIAL_REPORTS: SafetyReport[] = [
  {
    id: 'HAZ-202',
    type: 'Hazard',
    title: 'Trailing Cables - Walkway B',
    date: '2023-11-05',
    time: '08:45',
    location: 'Main Corridor',
    summary: 'Extension cords found across thoroughfare without cable covers.',
    immediateActions: 'Cables re-routed and taped down.',
    reportable: false,
    consequence: 2,
    likelihood: 4,
    status: 'Open',
    actions: [],
    attachments: []
  },
  {
    id: 'INC-101',
    type: 'Injury',
    title: 'Back Strain - Manual Handling',
    date: '2023-11-01',
    time: '14:20',
    location: 'Warehouse Dock A',
    involvedWorker: 'Michael Chen',
    summary: 'Twisted back while unloading heavy pallets.',
    immediateActions: 'Applied ice, restricted to light duties.',
    reportable: true,
    consequence: 3,
    likelihood: 3,
    status: 'Investigating',
    actions: [],
    attachments: []
  }
];

const INITIAL_BUSINESSES: Business[] = [
  { id: 'BUS-001', name: 'BuildWise Infrastructure', sector: 'Civil Engineering', workerCount: 142, status: 'Active', tier: 'Enterprise', enabledFeatures: Object.values(ViewType) },
  { id: 'BUS-002', name: 'Coastal Electrics PTY', sector: 'Electrical', workerCount: 28, status: 'Active', tier: 'Professional', enabledFeatures: [ViewType.DASHBOARD, ViewType.QUOTING, ViewType.LABOR, ViewType.HAZARDS, ViewType.INCIDENTS, ViewType.SCHEDULING, ViewType.SHMS, ViewType.REPORTS] },
  { id: 'BUS-003', name: 'GroundForce Concreting', sector: 'Construction', workerCount: 12, status: 'Active', tier: 'Basic', enabledFeatures: [ViewType.DASHBOARD, ViewType.ASSETS, ViewType.HAZARDS, ViewType.SHMS] }
];

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({ user: null, isAuthenticated: false });
  const [activeView, setActiveView] = useState<ViewType>(ViewType.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [businesses, setBusinesses] = useState<Business[]>(INITIAL_BUSINESSES);
  const [activeTenantId, setActiveTenantId] = useState(INITIAL_BUSINESSES[0].id);
  const [isTenantMenuOpen, setIsTenantMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [safetyReports, setSafetyReports] = useState<SafetyReport[]>(INITIAL_REPORTS);

  const activeTenant = useMemo(() => 
    businesses.find(b => b.id === activeTenantId) || businesses[0]
  , [businesses, activeTenantId]);

  const login = (user: User) => {
    setAuth({ user, isAuthenticated: true });
    setActiveView(user.role === 'EMPLOYEE' ? ViewType.MY_TASKS : user.role === 'SAAS_OWNER' ? ViewType.ADMIN_ANALYTICS : ViewType.DASHBOARD);
  };

  const logout = () => setAuth({ user: null, isAuthenticated: false });

  const allNavigation = [
    { name: 'Dashboard', icon: LayoutDashboard, view: ViewType.DASHBOARD, roles: ['COMPANY_ADMIN'] },
    { name: 'My Tasks', icon: Briefcase, view: ViewType.MY_TASKS, roles: ['EMPLOYEE'] },
    { name: 'Quoting Portal', icon: FileText, view: ViewType.QUOTING, roles: ['COMPANY_ADMIN'] },
    { name: 'Job Scoping', icon: ClipboardCheck, view: ViewType.SCOPING, roles: ['COMPANY_ADMIN'] },
    { name: 'Labor & Workforce', icon: Users, view: ViewType.LABOR, roles: ['COMPANY_ADMIN'] },
    { name: 'Asset Register', icon: Wrench, view: ViewType.ASSETS, roles: ['COMPANY_ADMIN', 'EMPLOYEE'] },
    { name: 'Vendor Mgmt', icon: Truck, view: ViewType.VENDORS, roles: ['COMPANY_ADMIN'] },
    { name: 'Safety & Hazards', icon: Eye, view: ViewType.HAZARDS, roles: ['COMPANY_ADMIN', 'EMPLOYEE'] },
    { name: 'SHMS', icon: BookOpenCheck, view: ViewType.SHMS, roles: ['COMPANY_ADMIN', 'EMPLOYEE'] },
    { name: 'Reports', icon: FilePieChart, view: ViewType.REPORTS, roles: ['COMPANY_ADMIN'] },
    { name: 'Scheduling', icon: Calendar, view: ViewType.SCHEDULING, roles: ['COMPANY_ADMIN'] },
  ];

  const filteredNavigation = useMemo(() => {
    if (!auth.user) return [];
    return allNavigation.filter(item => {
      const hasRole = item.roles.includes(auth.user!.role);
      const isFeatureEnabled = activeTenant.enabledFeatures.includes(item.view) || item.view === ViewType.MY_TASKS;
      return hasRole && isFeatureEnabled;
    });
  }, [auth.user, activeTenant]);

  const updateJob = (updatedJob: Job) => {
    setJobs(prev => prev.map(j => j.id === updatedJob.id ? updatedJob : j));
    
    // Trigger notifications for status changes to Allocated
    if (updatedJob.status === 'ALLOCATED') {
       updatedJob.assignedWorkers.forEach(workerId => {
          triggerNotification({
            id: `NT-${Date.now()}`,
            title: 'New Site Allocation',
            message: `You have been allocated to: ${updatedJob.title}. Please review SHMS docs.`,
            timestamp: new Date().toLocaleTimeString(),
            read: false,
            type: 'TASK'
          });
       });
    }
  };

  const addJob = (newJob: Job) => {
    setJobs(prev => [...prev, newJob]);
    triggerNotification({
      id: `NT-${Date.now()}`,
      title: 'New Project Created',
      message: `${newJob.title} has been added to the system.`,
      timestamp: new Date().toLocaleTimeString(),
      read: false,
      type: 'SYSTEM'
    });
  };

  const handleCreateReport = (report: SafetyReport) => {
    setSafetyReports(prev => [report, ...prev]);
    triggerNotification({
      id: `NT-${Date.now()}`,
      title: `New ${report.type} Logged`,
      message: `${report.involvedWorker || 'A worker'} reported a ${report.type.toLowerCase()}: ${report.title}`,
      timestamp: new Date().toLocaleTimeString(),
      read: false,
      type: 'COMPLIANCE'
    });
  };

  const triggerNotification = (notif: Notification) => setNotifications(prev => [notif, ...prev]);

  if (!auth.isAuthenticated) return <Login onLogin={login} />;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-inter">
      <aside className={`bg-slate-900 text-white transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col z-40`}>
        <div className="p-6 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className={`flex items-center gap-3 ${!isSidebarOpen && 'hidden'}`}>
            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center font-bold">C</div>
            <span className="font-bold text-lg tracking-tight">ComplyTech</span>
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-1 hover:bg-slate-800 rounded text-slate-400">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 mt-4 px-3 space-y-1 overflow-y-auto scrollbar-hide">
          {filteredNavigation.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveView(item.view)}
              className={`w-full flex items-center gap-4 px-3 py-2.5 rounded-lg transition-colors ${
                activeView === item.view 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              {isSidebarOpen && <span className="font-medium text-sm">{item.name}</span>}
            </button>
          ))}
          
          {auth.user?.role === 'SAAS_OWNER' && (
            <div className="pt-4 mt-4 border-t border-slate-800">
              {isSidebarOpen && <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-2 px-1">SaaS Control</p>}
              <button onClick={() => setActiveView(ViewType.ADMIN_ANALYTICS)} className={`w-full flex items-center gap-4 px-3 py-2.5 rounded-lg transition-colors mb-1 ${activeView === ViewType.ADMIN_ANALYTICS ? 'bg-blue-900/50 text-blue-400' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
                <BarChart3 size={20} />
                {isSidebarOpen && <span className="font-medium text-sm">Analytics</span>}
              </button>
              <button onClick={() => setActiveView(ViewType.BUSINESS)} className={`w-full flex items-center gap-4 px-3 py-2.5 rounded-lg transition-colors ${activeView === ViewType.BUSINESS ? 'bg-slate-700 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
                <Building2 size={20} />
                {isSidebarOpen && <span className="font-medium text-sm">Tenants</span>}
              </button>
            </div>
          )}
        </nav>

        <div className="p-4 border-t border-slate-800 shrink-0">
           <button onClick={logout} className={`w-full flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors ${!isSidebarOpen && 'justify-center'}`}>
             <LogOut size={18} />
             {isSidebarOpen && <span className="text-sm font-medium">Logout</span>}
           </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10 shrink-0">
          <h2 className="text-xl font-semibold text-slate-800 capitalize">{activeView.toLowerCase().replace('_', ' ')}</h2>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <Bell size={22} />
              {notifications.some(n => !n.read) && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>}
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50 scroll-smooth">
          <div className="max-w-7xl mx-auto">
            {activeView === ViewType.DASHBOARD && <Dashboard jobs={jobs} />}
            {activeView === ViewType.MY_TASKS && (
              <EmployeePortal 
                user={auth.user!} 
                jobs={jobs} 
                onJobUpdate={updateJob} 
                onReportCreate={handleCreateReport} 
              />
            )}
            {activeView === ViewType.QUOTING && <QuotingPortal jobs={jobs} onJobUpdate={updateJob} />}
            {activeView === ViewType.SCOPING && <ScopingPortal jobs={jobs} onJobUpdate={updateJob} onJobAdd={addJob} />}
            {activeView === ViewType.LABOR && <LaborPortal />}
            {activeView === ViewType.ASSETS && <AssetRegister />}
            {activeView === ViewType.SHMS && <SHMSPortal />}
            {activeView === ViewType.HAZARDS && (
              <SafetyHazardPortal 
                reports={safetyReports.filter(r => r.type === 'Hazard')} 
                onReportCreate={handleCreateReport} 
              />
            )}
            {activeView === ViewType.INCIDENTS && (
              <IncidentPortal 
                reports={safetyReports.filter(r => r.type === 'Injury')} 
                onReportCreate={handleCreateReport} 
              />
            )}
            {activeView === ViewType.REPORTS && <ReportsPortal />}
            {activeView === ViewType.SCHEDULING && <SchedulingPortal jobs={jobs} />}
            {activeView === ViewType.BUSINESS && (
              <BusinessPortal 
                businesses={businesses} 
                onUpdate={(updatedBus) => setBusinesses(prev => prev.map(b => b.id === updatedBus.id ? updatedBus : b))} 
              />
            )}
            {activeView === ViewType.ADMIN_ANALYTICS && <AdminAnalytics businesses={businesses} />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
