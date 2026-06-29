// src/data/index.js
// Central data store — imported by all feature components

export const PROJECTS = [
  { id: 'NES-001', name: 'HR AI Assistant',         customer: 'Nestlé',      pm: 'Arjun Mehta',   dm: 'Priya Sharma',  health: 'green',  progress: 72, budget: 5000000, consumed: 3200000, status: 'Active',    type: 'T&M',   billing: 'Monthly',   team: 9,  start: 'Jan 2026', end: 'Sep 2026' },
  { id: 'TCS-002', name: 'ERP Migration Phase 2',   customer: 'TCS',         pm: 'Priya Sharma',  dm: 'Arjun Mehta',   health: 'yellow', progress: 45, budget: 8000000, consumed: 5200000, status: 'Active',    type: 'Fixed', billing: 'Milestone', team: 14, start: 'Nov 2025', end: 'Jul 2026' },
  { id: 'INT-003', name: 'Data Analytics Platform', customer: 'Infosys',     pm: 'Kavya Reddy',   dm: 'Priya Sharma',  health: 'green',  progress: 88, budget: 3500000, consumed: 2800000, status: 'Active',    type: 'T&M',   billing: 'Monthly',   team: 6,  start: 'Mar 2026', end: 'Aug 2026' },
  { id: 'ZOM-004', name: 'Mobile App Revamp',       customer: 'Zomato',      pm: 'Rohan Gupta',   dm: 'Kavya Reddy',   health: 'red',    progress: 30, budget: 4200000, consumed: 3900000, status: 'Active',    type: 'Fixed', billing: 'Milestone', team: 11, start: 'Feb 2026', end: 'Jun 2026' },
  { id: 'PRE-005', name: 'Cloud Infra Setup',       customer: 'Prestige',    pm: 'Arjun Mehta',   dm: 'Priya Sharma',  health: 'green',  progress: 60, budget: 2000000, consumed: 900000,  status: 'Planning',  type: 'T&M',   billing: 'Monthly',   team: 4,  start: 'Jul 2026', end: 'Dec 2026' },
  { id: 'HCL-006', name: 'DevOps Transformation',  customer: 'HCL Tech',    pm: 'Priya Sharma',  dm: 'Arjun Mehta',   health: 'green',  progress: 95, budget: 6000000, consumed: 5700000, status: 'Completed', type: 'Fixed', billing: 'Milestone', team: 8,  start: 'Jun 2025', end: 'May 2026' },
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
  { project: 'ZOM-004', title: 'Customer UAT delayed by 2 weeks',      level: 'High',   owner: 'Rohan Gupta',  raised: 'Jun 20' },
  { project: 'TCS-002', title: 'Key resource leaving next month',       level: 'High',   owner: 'Priya Sharma', raised: 'Jun 22' },
  { project: 'NES-001', title: 'Third-party API integration delays',    level: 'Medium', owner: 'Arjun Mehta',  raised: 'Jun 25' },
  { project: 'INT-003', title: 'Data quality issues in source systems', level: 'Medium', owner: 'Kavya Reddy',  raised: 'Jun 26' },
  { project: 'PRE-005', title: 'Cloud budget may exceed by 10%',        level: 'Low',    owner: 'Arjun Mehta',  raised: 'Jun 27' },
];
