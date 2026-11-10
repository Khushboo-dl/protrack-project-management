export const PROJECT_STATUS = {
  active: { label: 'Active', className: 'bg-accent-50 text-accent-700 ring-accent-200' },
  completed: { label: 'Completed', className: 'bg-success-50 text-success-700 ring-emerald-200' },
  'on-hold': { label: 'On hold', className: 'bg-zinc-100 text-zinc-700 ring-zinc-200' },
}

export const TASK_STATUS = {
  todo: { label: 'To do', className: 'bg-zinc-100 text-zinc-700 ring-zinc-200' },
  'in-progress': { label: 'In progress', className: 'bg-accent-50 text-accent-700 ring-accent-200' },
  done: { label: 'Done', className: 'bg-success-50 text-success-700 ring-emerald-200' },
}

export const PRIORITY = {
  high: { label: 'High', className: 'bg-danger-50 text-danger-700 ring-red-200', dot: 'bg-danger-500' },
  medium: { label: 'Medium', className: 'bg-warning-50 text-warning-700 ring-amber-200', dot: 'bg-warning-500' },
  low: { label: 'Low', className: 'bg-zinc-100 text-zinc-700 ring-zinc-200', dot: 'bg-zinc-400' },
}
