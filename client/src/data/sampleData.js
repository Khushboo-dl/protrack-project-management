import { addDays, toISODate } from '../utils/dates.js'

// TEMPORARY SAMPLE DATA. Not saved to any database. Replaced by MongoDB-backed data in a later step.
const today = new Date()

export const sampleProjects = [
  {
    id: 'proj-1',
    name: 'Website Redesign',
    description: 'Refresh the marketing site with a new layout, copy, and performance pass.',
    status: 'active',
    priority: 'high',
    progress: 62,
    deadline: toISODate(addDays(today, 9)),
    color: 'bg-accent-600',
  },
  {
    id: 'proj-2',
    name: 'Client Onboarding Flow',
    description: 'Design and document the steps new clients take from signup to first delivery.',
    status: 'active',
    priority: 'medium',
    progress: 35,
    deadline: toISODate(addDays(today, 21)),
    color: 'bg-success-500',
  },
  {
    id: 'proj-3',
    name: 'Q4 Financial Review',
    description: 'Reconcile quarterly numbers and prepare the summary report.',
    status: 'completed',
    priority: 'low',
    progress: 100,
    deadline: toISODate(addDays(today, -4)),
    color: 'bg-warning-500',
  },
  {
    id: 'proj-4',
    name: 'Mobile App Prototype',
    description: 'Clickable prototype for user testing with five participants.',
    status: 'active',
    priority: 'high',
    progress: 15,
    deadline: toISODate(addDays(today, 3)),
    color: 'bg-accent-400',
  },
  {
    id: 'proj-5',
    name: 'Reading List Archive',
    description: 'Catalogue books and articles read this year with short notes.',
    status: 'on-hold',
    priority: 'low',
    progress: 48,
    deadline: toISODate(addDays(today, 45)),
    color: 'bg-zinc-400',
  },
]

export const sampleTasks = [
  { id: 'task-1', projectId: 'proj-1', title: 'Finalize homepage wireframes', status: 'done', priority: 'high', dueDate: toISODate(addDays(today, -2)) },
  { id: 'task-2', projectId: 'proj-1', title: 'Write hero section copy', status: 'in-progress', priority: 'high', dueDate: toISODate(addDays(today, 2)) },
  { id: 'task-3', projectId: 'proj-1', title: 'Optimize hero image sizes', status: 'todo', priority: 'medium', dueDate: toISODate(addDays(today, 6)) },
  { id: 'task-4', projectId: 'proj-1', title: 'QA pass on mobile breakpoints', status: 'todo', priority: 'medium', dueDate: toISODate(addDays(today, 9)) },
  { id: 'task-5', projectId: 'proj-2', title: 'Map current onboarding steps', status: 'done', priority: 'medium', dueDate: toISODate(addDays(today, -1)) },
  { id: 'task-6', projectId: 'proj-2', title: 'Draft welcome email sequence', status: 'in-progress', priority: 'medium', dueDate: toISODate(addDays(today, 7)) },
  { id: 'task-7', projectId: 'proj-2', title: 'Interview three recent clients', status: 'todo', priority: 'low', dueDate: toISODate(addDays(today, 14)) },
  { id: 'task-8', projectId: 'proj-3', title: 'Submit expense reconciliation', status: 'done', priority: 'low', dueDate: toISODate(addDays(today, -6)) },
  { id: 'task-9', projectId: 'proj-3', title: 'Circulate summary report', status: 'done', priority: 'low', dueDate: toISODate(addDays(today, -4)) },
  { id: 'task-10', projectId: 'proj-4', title: 'Sketch onboarding screens', status: 'in-progress', priority: 'high', dueDate: toISODate(addDays(today, 1)) },
  { id: 'task-11', projectId: 'proj-4', title: 'Recruit test participants', status: 'todo', priority: 'high', dueDate: toISODate(addDays(today, 4)) },
  { id: 'task-12', projectId: 'proj-5', title: 'Import 2024 reading notes', status: 'todo', priority: 'low', dueDate: toISODate(addDays(today, 30)) },
]
