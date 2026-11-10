import { daysUntil } from './dates.js'

export function computeProjectStats(projects, tasks) {
  const activeProjects = projects.filter((project) => project.status === 'active')
  const completedProjects = projects.filter((project) => project.status === 'completed')
  const pendingTasks = tasks.filter((task) => task.status !== 'done')
  const averageProgress = projects.length
    ? Math.round(projects.reduce((sum, project) => sum + project.progress, 0) / projects.length)
    : 0

  return {
    totalProjects: projects.length,
    activeCount: activeProjects.length,
    completedCount: completedProjects.length,
    pendingCount: pendingTasks.length,
    averageProgress,
  }
}

export function getUpcomingTasks(tasks, limit = 5) {
  return tasks
    .filter((task) => task.status !== 'done')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, limit)
    .map((task) => ({ ...task, daysLeft: daysUntil(task.dueDate) }))
}
