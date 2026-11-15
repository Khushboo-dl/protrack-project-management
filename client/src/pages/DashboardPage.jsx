import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Clock, FolderKanban, ListChecks } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import StatCard from '../components/ui/StatCard.jsx'
import Card from '../components/ui/Card.jsx'
import ProjectCard from '../components/projects/ProjectCard.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import { useEffect, useState } from 'react'
import { fetchProjects, fetchTasks } from '../lib/api.js'
import { computeProjectStats, getUpcomingTasks } from '../utils/stats.js'
import { formatDate } from '../utils/dates.js'
import { TaskStatusBadge } from '../components/ui/MetaBadges.jsx'

export default function DashboardPage() {
  
  const [projects, setProjects] = useState([])
const [tasks, setTasks] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')

useEffect(() => {
  async function loadDashboardData() {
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
      setError('Unable to load dashboard data.')
    } finally {
      setLoading(false)
    }
  }

  loadDashboardData()
}, [])

const stats = computeProjectStats(projects, tasks)

const activeProjects = projects
  .filter((project) => project.status === 'active')
  .slice(0, 3)

const upcomingTasks = getUpcomingTasks(tasks, 5) 

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="An overview of your projects, tasks, and deadlines."
      />

      {loading ? (
  <p className="text-sm text-zinc-500">Loading dashboard...</p>
) : error ? (
  <p className="text-sm text-red-600">{error}</p>
) : ( 
  <>

      <section aria-label="Key statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active projects" value={stats.activeCount} hint={`${stats.totalProjects} total`} icon={FolderKanban} />
        <StatCard label="Completed projects" value={stats.completedCount} hint={`${stats.averageProgress}% average progress`} icon={CheckCircle2} />
        <StatCard label="Pending tasks" value={stats.pendingCount} hint="Not yet done" icon={ListChecks} />
        <StatCard label="Upcoming deadlines" value={upcomingTasks.length} hint="Next five tasks" icon={Clock} />
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section aria-labelledby="active-projects-heading" className="space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 id="active-projects-heading" className="text-base font-semibold text-zinc-900">Active projects</h2>
            <Link to="/projects" className="inline-flex items-center gap-1 text-sm font-medium text-accent-600 hover:text-accent-700">
              View all
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
          {activeProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {activeProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <EmptyState title="No active projects" message="Projects you start working on will appear here." />
          )}
        </section>

        <section aria-labelledby="deadlines-heading" className="space-y-4">
          <h2 id="deadlines-heading" className="text-base font-semibold text-zinc-900">Upcoming deadlines</h2>
          <Card className="p-0">
            {upcomingTasks.length > 0 ? (
              <ul className="divide-y divide-zinc-100">
                {upcomingTasks.map((task) => (
                  <li key={task.id} className="flex items-start justify-between gap-3 px-5 py-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-zinc-900">{task.title}</p>
                      <p className="mt-0.5 text-xs text-zinc-500">{formatDate(task.dueDate)}</p>
                    </div>
                    <TaskStatusBadge status={task.status} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-5">
                <EmptyState title="No upcoming deadlines" />
              </div>
            )}
          </Card>
        </section>
      </div>
      </>
      )}
    </div>
  )
}
