import React, { useState } from 'react';
import LeaveManagement from './components/LeaveManagement';
import DeliveryRisk from './components/DeliveryRisk';
import NotificationsPage from './components/NotificationPage';
import ReportsPage from './components/ReportsPage';
import AICopilot from './components/AICopilot';
import ExecDashboard from './components/ExecDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import EmployeeDashboard from './components/EmployeeDashboard';
import ProjectPortfolio from './components/ProjectPortfolio';
import ProjectLifecycle from './components/ProjectLifecycle';
import ResourceAllocation from './components/ResourceAllocation';
import ProjectHealth from './components/ProjectHealth';
import ResourceUtilization from './components/ResourceUtilization';
import BenchManagement from './components/BenchManagement';

// ─── Shared Data ─────────────────────────────────────────────────────────────

export const PROJECTS = [
  { id: 'NES-001', name: 'HR AI Assistant',         customer: 'Nestlé',      pm: 'Arjun Mehta',   dm: 'Priya Sharma',  health: 'green',  progress: 72, budget: 5000000, consumed: 3200000, status: 'Active',    type: 'T&M',       billing: 'Monthly', team: 9,  start: 'Jan 2026', end: 'Sep 2026' },
  { id: 'TCS-002', name: 'ERP Migration Phase 2',   customer: 'TCS',         pm: 'Priya Sharma',  dm: 'Arjun Mehta',   health: 'yellow', progress: 45, budget: 8000000, consumed: 5200000, status: 'Active',    type: 'Fixed',     billing: 'Milestone', team: 14, start: 'Nov 2025', end: 'Jul 2026' },
  { id: 'INT-003', name: 'Data Analytics Platform', customer: 'Infosys',     pm: 'Kavya Reddy',   dm: 'Priya Sharma',  health: 'green',  progress: 88, budget: 3500000, consumed: 2800000, status: 'Active',    type: 'T&M',       billing: 'Monthly', team: 6,  start: 'Mar 2026', end: 'Aug 2026' },
  { id: 'ZOM-004', name: 'Mobile App Revamp',       customer: 'Zomato',      pm: 'Rohan Gupta',   dm: 'Kavya Reddy',   health: 'red',    progress: 30, budget: 4200000, consumed: 3900000, status: 'Active',    type: 'Fixed',     billing: 'Milestone', team: 11, start: 'Feb 2026', end: 'Jun 2026' },
  { id: 'PRE-005', name: 'Cloud Infra Setup',       customer: 'Prestige',    pm: 'Arjun Mehta',   dm: 'Priya Sharma',  health: 'green',  progress: 60, budget: 2000000, consumed: 900000,  status: 'Planning',  type: 'T&M',       billing: 'Monthly', team: 4,  start: 'Jul 2026', end: 'Dec 2026' },
  { id: 'HCL-006', name: 'DevOps Transformation',  customer: 'HCL Tech',    pm: 'Priya Sharma',  dm: 'Arjun Mehta',   health: 'green',  progress: 95, budget: 6000000, consumed: 5700000, status: 'Completed', type: 'Fixed',     billing: 'Milestone', team: 8,  start: 'Jun 2025', end: 'May 2026' },
];

export const EMPLOYEES = [
  { id: 'E001', name: 'Arjun Mehta',   role: 'Senior Developer',   dept: 'Engineering', project: 'NES-001', utilization: 92,  status: 'Billable', manager: 'Priya Sharma', avatar: 'linear-gradient(135deg,#3b82f6,#6366f1)', skills: ['React', 'Node.js', 'AWS'] },
  { id: 'E002', name: 'Priya Sharma',  role: 'Delivery Manager',   dept: 'Delivery',    project: 'TCS-002', utilization: 85,  status: 'Billable', manager: 'Kavya Reddy',  avatar: 'linear-gradient(135deg,#ec4899,#f43f5e)', skills: ['Project Mgmt', 'Agile', 'JIRA'] },
  { id: 'E003', name: 'Kavya Reddy',   role: 'Business Analyst',   dept: 'Analytics',   project: 'INT-003', utilization: 78,  status: 'Billable', manager: 'Priya Sharma', avatar: 'linear-gradient(135deg,#10b981,#14b8a6)', skills: ['SQL', 'Power BI', 'Python'] },
  { id: 'E004', name: 'Rohan Gupta',   role: 'UI/UX Designer',     dept: 'Design',      project: 'ZOM-004', utilization: 110, status: 'Billable', manager: 'Priya Sharma', avatar: 'linear-gradient(135deg,#f59e0b,#ef4444)', skills: ['Figma', 'CSS', 'React'] },
  { id: 'E005', name: 'Divya Singh',   role: 'DevOps Engineer',    dept: 'Infra',       project: '—',       utilization: 20,  status: 'Bench',    manager: 'Arjun Mehta',  avatar: 'linear-gradient(135deg,#8b5cf6,#6366f1)', skills: ['Docker', 'K8s', 'Azure'] },
  { id: 'E006', name: 'Aditya Kumar',  role: 'QA Engineer',        dept: 'QA',          project: 'NES-001', utilization: 88,  status: 'Billable', manager: 'Arjun Mehta',  avatar: 'linear-gradient(135deg,#06b6d4,#3b82f6)', skills: ['Selenium', 'Jest', 'Postman'] },
  { id: 'E007', name: 'Sneha Iyer',    role: 'Data Engineer',      dept: 'Analytics',   project: 'INT-003', utilization: 95,  status: 'Billable', manager: 'Kavya Reddy',  avatar: 'linear-gradient(135deg,#f43f5e,#fb923c)', skills: ['Python', 'Spark', 'Azure ML'] },
  { id: 'E008', name: 'Karthik Nair',  role: 'Data Scientist',     dept: 'Analytics',   project: '—',       utilization: 15,  status: 'Bench',    manager: 'Kavya Reddy',  avatar: 'linear-gradient(135deg,#34d399,#10b981)', skills: ['Python', 'Spark', 'Azure ML'] },
];

export const MILESTONES = [
  { name: 'Requirements Freeze', project: 'NES-001', due: 'Jul 15',  pct: 100, status: 'done'    },
  { name: 'MVP Build',           project: 'NES-001', due: 'Aug 10',  pct: 72,  status: 'active'  },
  { name: 'UAT Sign-off',        project: 'NES-001', due: 'Aug 28',  pct: 0,   status: 'pending' },
  { name: 'Go Live',             project: 'NES-001', due: 'Sep 5',   pct: 0,   status: 'pending' },
  { name: 'Data Migration',      project: 'TCS-002', due: 'Jul 20',  pct: 45,  status: 'active'  },
];

export const TIMESHEETS = [
  { id: 'TS001', employee: 'Arjun Mehta',  project: 'NES-001', hours: 40, week: 'W26', status: 'Pending'  },
  { id: 'TS002', employee: 'Kavya Reddy',  project: 'INT-003', hours: 38, week: 'W26', status: 'Pending'  },
  { id: 'TS003', employee: 'Rohan Gupta',  project: 'ZOM-004', hours: 42, week: 'W26', status: 'Pending'  },
  { id: 'TS004', employee: 'Aditya Kumar', project: 'NES-001', hours: 40, week: 'W26', status: 'Approved' },
];

export const RISKS = [
  { project: 'ZOM-004', title: 'Customer UAT delayed by 2 weeks',         level: 'High',   owner: 'Rohan Gupta',  raised: 'Jun 20' },
  { project: 'TCS-002', title: 'Key resource leaving next month',          level: 'High',   owner: 'Priya Sharma', raised: 'Jun 22' },
  { project: 'NES-001', title: 'Third-party API integration delays',       level: 'Medium', owner: 'Arjun Mehta',  raised: 'Jun 25' },
  { project: 'INT-003', title: 'Data quality issues in source systems',    level: 'Medium', owner: 'Kavya Reddy',  raised: 'Jun 26' },
  { project: 'PRE-005', title: 'Cloud budget may exceed by 10%',           level: 'Low',    owner: 'Arjun Mehta',  raised: 'Jun 27' },
];

export const NOTIFICATIONS = [
  { id: 1, icon: '⚠️', color: '#ef4444', title: 'ZOM-004 is critically at risk',          desc: 'Budget consumed 93% with 30% completion. Immediate action needed.',     time: '10 mins ago',  unread: true  },
  { id: 2, icon: '✅', color: '#10b981', title: 'Timesheet approved — Aditya Kumar',       desc: 'Week 26 timesheet for NES-001 has been approved.',                      time: '1 hour ago',   unread: true  },
  { id: 3, icon: '📋', color: '#3b82f6', title: '3 timesheets pending your approval',       desc: 'Arjun Mehta, Kavya Reddy, and Rohan Gupta — Week 26.',                 time: '2 hours ago',  unread: true  },
  { id: 4, icon: '📅', color: '#f59e0b', title: 'Leave request from Kavya Reddy',          desc: 'Annual Leave Jul 7–11 (5 days). Awaiting your approval.',              time: '3 hours ago',  unread: false },
  { id: 5, icon: '🎯', color: '#8b5cf6', title: 'Milestone achieved — NES-001',            desc: 'Requirements Freeze milestone marked complete.',                        time: 'Yesterday',    unread: false },
];

export const REPORTS = [
  { icon: '📊', name: 'Project Status Report',       desc: 'Health, progress & risks across all projects', color: '#3b82f6' },
  { icon: '💰', name: 'Revenue & Billing Report',    desc: 'PO consumption, invoices & projections',       color: '#10b981' },
  { icon: '👥', name: 'Resource Utilization Report', desc: 'Billable vs bench vs internal breakdown',      color: '#6366f1' },
  { icon: '⏱️', name: 'Timesheet Summary',           desc: 'Hours logged per project and employee',        color: '#f59e0b' },
  { icon: '⚠️', name: 'Risk Register Export',        desc: 'All open risks with mitigation status',        color: '#ef4444' },
  { icon: '📅', name: 'Leave & Absence Report',      desc: 'Team leave calendar and capacity impact',      color: '#ec4899' },
];

export const AI_RESPONSES = {
  'risk': '🔴 ZOM-004 is critically at risk — budget 93% consumed with only 30% completion. TCS-002 has a key resource departure risk next month.\n\n✅ Recommended: Escalate ZOM-004 to steering committee. Consider resource swap from INT-003 bench.',
  'resource': '👥 Current bench: Divya Singh (DevOps, 18 days) and Karthik Nair (Data Science, 18 days).\n\n💡 Suggestion: Assign Divya to PRE-005 (Cloud Infra) — 94% skill match. Assign Karthik to INT-003 analytics module — 87% match.',
  'utilization': '📊 Overall utilization: 84% (target: 80%).\n\nBillable: 68% | Internal: 10% | Training: 12% | Bench: 10%\n\n⚠️ Rohan Gupta is over-allocated at 110%. Recommend rebalancing ZOM-004 team.',
  'forecast': '📅 Delivery Forecast:\n• NES-001 — On track for Sep 5 Go Live ✅\n• TCS-002 — At risk, 2-week delay likely ⚠️\n• ZOM-004 — Critical, recommend scope reduction 🔴\n• INT-003 — On track ✅',
  'budget': '💰 Budget Summary (FY26):\n• Total PO Value: ₹28.7 Cr\n• Consumed: ₹21.8 Cr (76%)\n• Revenue Recognised: ₹14.5 Cr\n• ZOM-004 overrun: ₹3.9Cr / ₹4.2Cr budget (93%)',
  'default': '🤖 I can help you with:\n• Project risk analysis\n• Resource recommendations\n• Delivery forecasts\n• Budget status\n• Utilization reports\n\nTry asking: "What are the top risks this week?" or "Who is on bench?"',
};

export const AI_SUGGESTIONS = [
  'What are the top risks this week?',
  'Who is available on bench?',
  'Forecast delivery for all projects',
  'Show budget status',
  'Overall utilization summary',
];

// ─── Utility Helpers ──────────────────────────────────────────────────────────

export const fmt  = v => `₹${(v / 100000).toFixed(1)}L`;
export const pct  = (a, b) => Math.round((a / b) * 100);

export const healthBadge = h => (
  h === 'green'  ? <span className="badge badge-green">🟢 Green</span>  :
  h === 'yellow' ? <span className="badge badge-yellow">🟡 Yellow</span> :
                   <span className="badge badge-red">🔴 Red</span>
);
export const statusBadge = s => (
  s === 'Active'    ? <span className="badge badge-green">Active</span>    :
  s === 'Planning'  ? <span className="badge badge-blue">Planning</span>   :
  s === 'Completed' ? <span className="badge badge-gray">Completed</span>  :
                      <span className="badge badge-yellow">On Hold</span>
);
export const riskBadge = l => (
  l === 'High'   ? <span className="badge badge-red">🔴 High</span>     :
  l === 'Medium' ? <span className="badge badge-yellow">🟡 Medium</span> :
                   <span className="badge badge-green">🟢 Low</span>
);

// ─── Users ────────────────────────────────────────────────────────────────────

const USERS = {
  ceo: { id: 'ceo', name: 'Vikram Nair',    role: 'CEO',              email: 'vikram@cogniflow.in',  pass: 'ceo123',  color: 'linear-gradient(135deg,#6366f1,#8b5cf6)', initials: 'VN' },
  dm:  { id: 'dm',  name: 'Priya Sharma',   role: 'Delivery Manager', email: 'priya@cogniflow.in',   pass: 'dm123',   color: 'linear-gradient(135deg,#ec4899,#f43f5e)', initials: 'PS' },
  pm:  { id: 'pm',  name: 'Arjun Mehta',    role: 'Project Manager',  email: 'arjun@cogniflow.in',   pass: 'pm123',   color: 'linear-gradient(135deg,#3b82f6,#6366f1)', initials: 'AM' },
  emp: { id: 'emp', name: 'Kavya Reddy',    role: 'Developer',        email: 'kavya@cogniflow.in',   pass: 'emp123',  color: 'linear-gradient(135deg,#10b981,#14b8a6)', initials: 'KR' },
  fin: { id: 'fin', name: 'Rahul Verma',    role: 'Finance Manager',  email: 'rahul@cogniflow.in',   pass: 'fin123',  color: 'linear-gradient(135deg,#f59e0b,#ef4444)', initials: 'RV' },
};

// ─── Stub Pages (Finance & Timesheet — not in separate files) ─────────────────

function FinanceDashboard() {
  return (
    <div className="fade-in">
      <div className="page-header">
        <h2>Finance Dashboard</h2>
        <p>Revenue, billing, and PO consumption overview</p>
      </div>
      <div className="stats-grid cols-4">
        {[
          { c: 'green',  icon: '💰', label: 'Revenue FY26',   val: '₹14.5 Cr', sub: '↑ 18% YoY' },
          { c: 'blue',   icon: '📄', label: 'Total PO Value', val: '₹28.7 Cr', sub: '6 active POs' },
          { c: 'yellow', icon: '📊', label: 'PO Consumed',    val: '76%',       sub: '₹21.8 Cr used' },
          { c: 'purple', icon: '🧾', label: 'Pending Invoice',val: '₹3.2 Cr',  sub: '4 invoices' },
        ].map((s, i) => (
          <div key={i} className={`stat-card ${s.c}`}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.val}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-header"><div className="card-title">Project-wise PO Consumption</div></div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Project</th><th>Customer</th><th>PO Value</th><th>Consumed</th><th>Remaining</th><th>% Used</th></tr>
            </thead>
            <tbody>
              {PROJECTS.map(p => (
                <tr key={p.id}>
                  <td><span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--accent)' }}>{p.id}</span></td>
                  <td style={{ fontSize: 12 }}>{p.customer}</td>
                  <td style={{ fontWeight: 700 }}>{fmt(p.budget)}</td>
                  <td style={{ color: 'var(--text2)' }}>{fmt(p.consumed)}</td>
                  <td style={{ color: 'var(--green)' }}>{fmt(p.budget - p.consumed)}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 80 }}>
                        <div className="progress-fill" style={{
                          width: pct(p.consumed, p.budget) + '%',
                          background: pct(p.consumed, p.budget) > 85 ? 'var(--red)' : 'var(--accent)',
                        }} />
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700 }}>{pct(p.consumed, p.budget)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function TimesheetModule({ user }) {
  const mySheets = TIMESHEETS.filter(t =>
    user.id === 'emp' || user.id === 'pm' ? t.employee === user.name : true
  );
  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Timesheets</h2>
            <p>{user.role} — Week 26, June 2026</p>
          </div>
          {(user.id === 'emp' || user.id === 'pm') && (
            <button className="btn btn-primary">+ Log Hours</button>
          )}
        </div>
      </div>
      <div className="card">
        <div className="card-header">
          <div className="card-title">
            {user.id === 'dm' || user.id === 'ceo' ? 'All Timesheets' : 'My Timesheets'}
          </div>
          {(user.id === 'dm' || user.id === 'pm') && (
            <button className="btn btn-sm btn-secondary">Bulk Approve</button>
          )}
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Employee</th><th>Project</th><th>Hours</th><th>Week</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {mySheets.map(t => (
                <tr key={t.id}>
                  <td style={{ fontWeight: 600 }}>{t.employee}</td>
                  <td><span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--accent)' }}>{t.project}</span></td>
                  <td>{t.hours}h</td>
                  <td style={{ color: 'var(--text2)', fontSize: 12 }}>{t.week}</td>
                  <td>
                    <span className={`badge ${t.status === 'Approved' ? 'badge-green' : 'badge-yellow'}`}>
                      {t.status}
                    </span>
                  </td>
                  <td>
                    {t.status === 'Pending' && (user.id === 'dm' || user.id === 'pm') ? (
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-sm btn-success">✓ Approve</button>
                        <button className="btn btn-sm btn-danger">✗ Reject</button>
                      </div>
                    ) : (
                      <button className="btn btn-sm btn-secondary">View</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Nav Config ───────────────────────────────────────────────────────────────

const NAV = {
  ceo: [
    { group: 'Overview',      items: [{ key: 'exec-dash', label: 'Executive Dashboard', icon: '📊' }, { key: 'reports', label: 'Reports', icon: '📈' }] },
    { group: 'Delivery',      items: [{ key: 'portfolio', label: 'Project Portfolio', icon: '📁' }, { key: 'health', label: 'Project Health', icon: '💚' }, { key: 'risks', label: 'Delivery Risks', icon: '⚠️' }] },
    { group: 'Resources',     items: [{ key: 'utilization', label: 'Utilization', icon: '👥' }, { key: 'bench', label: 'Bench Management', icon: '💺' }] },
    { group: 'Intelligence',  items: [{ key: 'ai', label: 'AI Copilot', icon: '🤖' }, { key: 'notif', label: 'Notifications', icon: '🔔', badge: 3 }] },
  ],
  dm: [
    { group: 'Overview',      items: [{ key: 'mgr-dash', label: 'Manager Dashboard', icon: '📊' }] },
    { group: 'Delivery',      items: [{ key: 'portfolio', label: 'Project Portfolio', icon: '📁' }, { key: 'lifecycle', label: 'Project Lifecycle', icon: '🔄' }, { key: 'health', label: 'Project Health', icon: '💚' }, { key: 'risks', label: 'Delivery Risks', icon: '⚠️' }] },
    { group: 'Resources',     items: [{ key: 'allocation', label: 'Resource Allocation', icon: '👥' }, { key: 'utilization', label: 'Utilization', icon: '📈' }, { key: 'bench', label: 'Bench Management', icon: '💺' }, { key: 'leave', label: 'Leave Management', icon: '📅' }] },
    { group: 'Timesheets',    items: [{ key: 'timesheet', label: 'Timesheets', icon: '⏱️', badge: 3 }] },
    { group: 'Intelligence',  items: [{ key: 'ai', label: 'AI Copilot', icon: '🤖' }, { key: 'notif', label: 'Notifications', icon: '🔔', badge: 3 }, { key: 'reports', label: 'Reports', icon: '📑' }] },
  ],
  pm: [
    { group: 'Overview',      items: [{ key: 'mgr-dash', label: 'Manager Dashboard', icon: '📊' }] },
    { group: 'Projects',      items: [{ key: 'portfolio', label: 'My Projects', icon: '📁' }, { key: 'lifecycle', label: 'Lifecycle', icon: '🔄' }, { key: 'health', label: 'Health', icon: '💚' }, { key: 'risks', label: 'Risks', icon: '⚠️' }] },
    { group: 'Team',          items: [{ key: 'allocation', label: 'Allocations', icon: '👥' }, { key: 'timesheet', label: 'Timesheets', icon: '⏱️', badge: 3 }, { key: 'leave', label: 'Leaves', icon: '📅' }] },
    { group: 'Intelligence',  items: [{ key: 'ai', label: 'AI Copilot', icon: '🤖' }, { key: 'notif', label: 'Notifications', icon: '🔔', badge: 2 }] },
  ],
  emp: [
    { group: 'My Work',       items: [{ key: 'emp-dash', label: 'My Dashboard', icon: '🏠' }, { key: 'timesheet', label: 'My Timesheets', icon: '⏱️', badge: 1 }, { key: 'leave', label: 'My Leaves', icon: '📅' }] },
    { group: 'Projects',      items: [{ key: 'portfolio', label: 'My Projects', icon: '📁' }] },
    { group: 'Other',         items: [{ key: 'notif', label: 'Notifications', icon: '🔔', badge: 1 }, { key: 'ai', label: 'AI Assistant', icon: '🤖' }] },
  ],
  fin: [
    { group: 'Finance',       items: [{ key: 'fin-dash', label: 'Finance Dashboard', icon: '💰' }, { key: 'reports', label: 'Reports', icon: '📑' }] },
    { group: 'Timesheets',    items: [{ key: 'timesheet', label: 'Timesheet Lock', icon: '🔒' }] },
    { group: 'Notifications', items: [{ key: 'notif', label: 'Notifications', icon: '🔔', badge: 1 }] },
  ],
};

const PAGE_TITLES = {
  'exec-dash':   'Executive Dashboard',
  'mgr-dash':    'Manager Dashboard',
  'emp-dash':    'My Dashboard',
  'fin-dash':    'Finance Dashboard',
  'portfolio':   'Project Portfolio',
  'lifecycle':   'Project Lifecycle',
  'allocation':  'Resource Allocation',
  'health':      'Project Health',
  'timesheet':   'Timesheets',
  'utilization': 'Resource Utilization',
  'bench':       'Bench Management',
  'leave':       'Leave Management',
  'risks':       'Delivery Risks',
  'notif':       'Notifications',
  'reports':     'Reports',
  'ai':          'AI Copilot',
};

const DEFAULT_PAGE = { ceo: 'exec-dash', dm: 'mgr-dash', pm: 'mgr-dash', emp: 'emp-dash', fin: 'fin-dash' };

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [user, setUser]           = useState(null);
  const [page, setPage]           = useState('');
  const [roleSelect, setRoleSelect] = useState('ceo');

  const doLogin  = () => { setUser(USERS[roleSelect]); setPage(DEFAULT_PAGE[roleSelect]); };
  const doLogout = () => { setUser(null); setPage(''); };

  // ── Login screen ──
  if (!user) {
    return (
      <div className="login-page">
        <div className="login-bg" />
        <div className="login-grid" />
        <div className="login-card">
          <div className="login-logo">
            <div className="login-logo-mark">⚡</div>
            <h1>CogniFlow</h1>
            <p>Enterprise Project Governance Platform</p>
          </div>
          <div className="login-section-title">Select Role to Demo</div>
          <div className="role-grid">
            {Object.entries(USERS).map(([k, u]) => (
              <div key={k} className={`role-btn ${roleSelect === k ? 'active' : ''}`} onClick={() => setRoleSelect(k)}>
                <div className="role-icon">{k === 'ceo' ? '👔' : k === 'dm' ? '🎯' : k === 'pm' ? '📋' : k === 'emp' ? '💻' : '💰'}</div>
                <div className="role-name">{k.toUpperCase()}</div>
                <div className="role-sub">{u.name.split(' ')[0]}</div>
              </div>
            ))}
          </div>
          <div className="login-field">
            <label>Email</label>
            <input type="email" value={USERS[roleSelect].email} readOnly style={{ color: 'var(--text2)' }} />
          </div>
          <div className="login-field">
            <label>Password</label>
            <input type="password" value={USERS[roleSelect].pass} readOnly style={{ color: 'var(--text2)' }} />
          </div>
          <button className="login-btn" onClick={doLogin}>Sign In as {USERS[roleSelect].role} →</button>
          <div className="login-creds">
            <strong>Demo Credentials</strong>
            {Object.values(USERS).map(u => <div key={u.id}>{u.email} / {u.pass}</div>)}
          </div>
        </div>
      </div>
    );
  }

  // ── Page renderer ──
  const renderPage = () => {
    switch (page) {
      case 'exec-dash':   return <ExecDashboard />;
      case 'mgr-dash':    return <ManagerDashboard user={user} />;
      case 'emp-dash':    return <EmployeeDashboard user={user} />;
      case 'fin-dash':    return <FinanceDashboard />;
      case 'portfolio':   return <ProjectPortfolio />;
      case 'lifecycle':   return <ProjectLifecycle />;
      case 'allocation':  return <ResourceAllocation />;
      case 'health':      return <ProjectHealth />;
      case 'timesheet':   return <TimesheetModule user={user} />;
      case 'utilization': return <ResourceUtilization />;
      case 'bench':       return <BenchManagement />;
      case 'leave':       return <LeaveManagement />;
      case 'risks':       return <DeliveryRisk RISKS={RISKS} riskBadge={riskBadge} />;
      case 'notif':       return <NotificationsPage NOTIFICATIONS={NOTIFICATIONS} />;
      case 'reports':     return <ReportsPage REPORTS={REPORTS} />;
      case 'ai':          return <AICopilot AI_RESPONSES={AI_RESPONSES} AI_SUGGESTIONS={AI_SUGGESTIONS} />;
      default:            return <ExecDashboard />;
    }
  };

  const nav = NAV[user.id] || NAV.emp;

  return (
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">⚡</div>
          <div className="sidebar-logo-text">CogniFlow</div>
        </div>
        <div className="sidebar-nav">
          {nav.map(group => (
            <div key={group.group}>
              <div className="nav-group-label">{group.group}</div>
              {group.items.map(item => (
                <div
                  key={item.key}
                  className={`nav-item ${page === item.key ? 'active' : ''}`}
                  onClick={() => setPage(item.key)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                  {item.badge && <span className="nav-badge">{item.badge}</span>}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="sidebar-user">
          <div className="user-avatar" style={{ background: user.color }}>{user.initials}</div>
          <div className="user-info">
            <div className="user-name">{user.name}</div>
            <div className="user-role">{user.role}</div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="main">
        <div className="topbar">
          <div className="topbar-title">{PAGE_TITLES[page] || 'Dashboard'}</div>
          <div className="topbar-search">
            <span className="search-icon">🔍</span>
            <input placeholder="Search projects, employees..." />
          </div>
          <div className="topbar-actions">
            <div className="icon-btn" onClick={() => setPage('notif')}>
              🔔<span className="badge">{NOTIFICATIONS.filter(n => n.unread).length}</span>
            </div>
            <div className="icon-btn">⚙️</div>
            <button className="logout-btn" onClick={doLogout}>← Sign Out</button>
          </div>
        </div>
        <div className="content">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}