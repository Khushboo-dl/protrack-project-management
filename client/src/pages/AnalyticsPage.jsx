import PageHeader from '../components/ui/PageHeader.jsx'
import { useEffect, useState } from 'react'
import { fetchProjects, fetchTasks } from '../lib/api.js'
import Card from '../components/ui/Card.jsx'
import ProgressBar from '../components/ui/ProgressBar.jsx'
import StatCard from '../components/ui/StatCard.jsx'
import { computeProjectStats } from '../utils/stats.js'
import { PRIORITY, TASK_STATUS } from '../utils/constants.js'
import { CheckCircle2, Gauge, TriangleAlert, FolderKanban } from 'lucide-react'

const STATUS_SEGMENT_COLORS = {
  todo: 'bg-zinc-300',
  'in-progress': 'bg-accent-500',
  done: 'bg-success-500',
}

const RING_RADIUS = 52
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

function countBy(items, key) {
  return items.reduce((counts, item) => {
    counts[item[key]] = (counts[item[key]] ?? 0) + 1
    return counts
  }, {})
}

export default function AnalyticsPage() {
  const [projects, setProjects] = useState([])
const [tasks, setTasks] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')

useEffect(() => {
  async function loadAnalyticsData() {
    try {
      setLoading(true)

      const [projectsData, tasksData] = await Promise.all([
        fetchProjects(),
        fetchTasks(),
      ])

      setProjects(projectsData)
      setTasks(tasksData)
      setError('')
    } catch (err) {
      console.error(err)
      setError('Unable to load analytics data.')
    } finally {
      setLoading(false)
    }
  }

  loadAnalyticsData()
}, [])

const stats = computeProjectStats(projects, tasks)

const completionRate = tasks.length
  ? Math.round(
      (tasks.filter((task) => task.status === 'done').length / tasks.length) * 100
    )
  : 0

const openHighPriority = tasks.filter(
  (task) => task.status !== 'done' && task.priority === 'high'
).length

const statusCounts = countBy(tasks, 'status')
const openTasks = tasks.filter((task) => task.status !== 'done')
const priorityCounts = countBy(openTasks, 'priority')
const ringOffset = RING_CIRCUMFERENCE * (1 - completionRate / 100)
 

  return (
    <div className="space-y-8">
      <PageHeader title="Analytics" description="How your projects and tasks are progressing." />

      {loading ? (
  <p className="text-sm text-zinc-500">Loading analytics...</p>
) : error ? (
  <p className="text-sm text-red-600">{error}</p>
) : (
  <>
      <section aria-label="Analytics summary" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Average progress" value={`${stats.averageProgress}%`} hint="Across all projects" icon={Gauge} />
        <StatCard label="Task completion" value={`${completionRate}%`} hint={`${statusCounts.done ?? 0} of ${tasks.length} tasks`} icon={CheckCircle2} />
        <StatCard label="Open high priority" value={openHighPriority} hint="Tasks needing attention" icon={TriangleAlert} />
        <StatCard label="Completed projects" value={stats.completedCount} hint={`of ${stats.totalProjects} projects`} icon={FolderKanban} />
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="space-y-5 lg:col-span-2">
          <div>
            <h2 className="text-base font-semibold text-zinc-900">Project progress</h2>
            <p className="text-sm text-zinc-500">Percent complete for each project.</p>
          </div>
          <ul className="space-y-5">
            {projects.map((project) => (
              <li key={project.id}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-zinc-800">{project.name}</span>
                  <span className="font-semibold text-zinc-900">{project.progress}%</span>
                </div>
                <ProgressBar value={project.progress} colorClass={project.color} label={`${project.name} progress`} />
              </li>
            ))}
          </ul>
        </Card>

        <Card className="flex flex-col items-center justify-center text-center">
          <h2 className="self-start text-base font-semibold text-zinc-900">Task completion</h2>
          <div className="relative my-6 h-36 w-36">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" role="img" aria-label={`${completionRate}% of tasks complete`}>
              <circle cx="60" cy="60" r={RING_RADIUS} fill="none" stroke="#f4f4f5" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r={RING_RADIUS}
                fill="none"
                stroke="#7c3aed"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={ringOffset}
                className="transition-[stroke-dashoffset] duration-700 ease-out"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-2xl font-semibold text-zinc-900">
              {completionRate}%
            </span>
          </div>
          <p className="text-sm text-zinc-500">{tasks.length - (statusCounts.done ?? 0)} tasks remaining</p>
        </Card>

        <Card className="space-y-5 lg:col-span-2">
          <div>
            <h2 className="text-base font-semibold text-zinc-900">Tasks by status</h2>
            <p className="text-sm text-zinc-500">Distribution of all {tasks.length} tasks.</p>
          </div>
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-zinc-100" role="img" aria-label="Task status distribution">
            {Object.keys(TASK_STATUS).map((status) => (
              <div
                key={status}
                className={`h-full transition-[width] duration-500 ${STATUS_SEGMENT_COLORS[status]}`}
                style={{ width: `${((statusCounts[status] ?? 0) / tasks.length) * 100}%` }}
              />
            ))}
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {Object.entries(TASK_STATUS).map(([status, meta]) => (
              <li key={status} className="flex items-center justify-between rounded-lg bg-zinc-50 px-4 py-3">
                <span className="flex items-center gap-2 text-sm text-zinc-700">
                  <span className={`h-2.5 w-2.5 rounded-full ${STATUS_SEGMENT_COLORS[status]}`} aria-hidden="true" />
                  {meta.label}
                </span>
                <span className="text-sm font-semibold text-zinc-900">{statusCounts[status] ?? 0}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="space-y-5">
          <div>
            <h2 className="text-base font-semibold text-zinc-900">Open tasks by priority</h2>
            <p className="text-sm text-zinc-500">{openTasks.length} tasks not yet done.</p>
          </div>
          <ul className="space-y-4">
            {Object.entries(PRIORITY).map(([priority, meta]) => {
              const count = priorityCounts[priority] ?? 0
              const percent = openTasks.length ? (count / openTasks.length) * 100 : 0
              return (
                <li key={priority}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-zinc-700">{meta.label}</span>
                    <span className="font-semibold text-zinc-900">{count}</span>
                  </div>
                  <ProgressBar value={percent} colorClass={meta.dot} label={`${meta.label} priority open tasks`} />
                </li>
              )
            })}
          </ul>
        </Card>
      </div>
        </>
)}
    </div>
  )
}
