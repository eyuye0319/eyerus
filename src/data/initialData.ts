import { TodoItem } from '../types/todo';

const getRelativeDateStr = (daysOffset: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
};

export const INITIAL_TODOS: TodoItem[] = [
  {
    id: 'demo-1',
    title: 'Complete Wubgzer Todo Application portfolio features',
    description: 'Ensure dark mode, statistics, filtering, search, subtasks, and local storage persistence work seamlessly.',
    completed: false,
    priority: 'high',
    category: 'Code',
    dueDate: getRelativeDateStr(0), // Today
    createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    updatedAt: new Date().toISOString(),
    pinned: true,
    tags: ['React', 'TypeScript', 'Portfolio'],
    subtasks: [
      { id: 'sub-1', title: 'Implement local storage persistence engine', completed: true },
      { id: 'sub-2', title: 'Add dark/light theme toggle with system preference', completed: true },
      { id: 'sub-3', title: 'Design responsive statistics dashboard with progress bar', completed: true },
      { id: 'sub-4', title: 'Finalize README and author attribution', completed: false },
    ]
  },
  {
    id: 'demo-2',
    title: 'Review pull request for new authentication service',
    description: 'Check security implications, token refresh logic, and unit test coverage.',
    completed: true,
    priority: 'high',
    category: 'Work',
    dueDate: getRelativeDateStr(-1), // Yesterday (completed)
    createdAt: new Date(Date.now() - 3600000 * 24 * 3).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    pinned: false,
    tags: ['CodeReview', 'Security'],
    subtasks: [
      { id: 'sub-2-1', title: 'Verify JWT expiration bounds', completed: true },
      { id: 'sub-2-2', title: 'Test OAuth fallback endpoints', completed: true }
    ]
  },
  {
    id: 'demo-3',
    title: 'Prepare weekly engineering sprint summary & demo slides',
    description: 'Gather metrics on velocity, resolved tickets, and upcoming roadmap milestones for management.',
    completed: false,
    priority: 'medium',
    category: 'Work',
    dueDate: getRelativeDateStr(1), // Tomorrow
    createdAt: new Date(Date.now() - 3600000 * 24 * 1).toISOString(),
    updatedAt: new Date().toISOString(),
    pinned: false,
    tags: ['Sprint', 'Docs'],
    subtasks: [
      { id: 'sub-3-1', title: 'Export Jira sprint velocity report', completed: true },
      { id: 'sub-3-2', title: 'Draft key achievements slides', completed: false }
    ]
  },
  {
    id: 'demo-4',
    title: '30-minute afternoon cardio & core workout session',
    description: 'Maintain fitness routine: 20 mins HIIT + 10 mins core stretching.',
    completed: false,
    priority: 'low',
    category: 'Health',
    dueDate: getRelativeDateStr(0),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    pinned: false,
    tags: ['Fitness', 'Wellness']
  },
  {
    id: 'demo-5',
    title: 'Study system design patterns for distributed caches',
    description: 'Read articles on Redis Cluster failover and Cache-Aside vs Write-Through strategies.',
    completed: true,
    priority: 'medium',
    category: 'Study',
    dueDate: getRelativeDateStr(-2),
    createdAt: new Date(Date.now() - 3600000 * 24 * 4).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 24 * 1).toISOString(),
    pinned: false,
    tags: ['SystemDesign', 'Architecture']
  },
  {
    id: 'demo-6',
    title: 'Order new ergonomic workspace desk accessories',
    description: 'Pick up cable management tray and dual monitor arms.',
    completed: false,
    priority: 'low',
    category: 'Shopping',
    dueDate: getRelativeDateStr(3),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    pinned: false,
    tags: ['Setup', 'Hardware']
  }
];
