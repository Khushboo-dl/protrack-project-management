import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, FileQuestion, Flag } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import Card from '../components/ui/Card.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ProgressBar from '../components/ui/ProgressBar.jsx'
import TaskRow from '../components/projects/TaskRow.jsx'
import { PriorityBadge, ProjectStatusBadge } from '../components/ui/MetaBadges.jsx'
import { sampleProjects, sampleTasks } from '../data/sampleData.js'
import { describeDeadline, formatDate } from '../utils/dates.js'

export default function ProjectDetailsPage() {
  const { projectId } = useParams()
  const project = sampleProjects.find((item) => item.id === projectId)

  if (!project) {
    return (
      <div className="space-y-6">
        <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-600 hover:text-accent-700">
          <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
          Back to projects
        </Link>
        <EmptyState icon={FileQuestion} title="Project not found" message="This project may have been removed or the link is incorrect." />
      </div>
    )
  }

  const projectTasks = sampleTasks.filter((task) => task.projectId === project.id)
  const completedCount = projectTasks.filter((task) => task.status === 'done').length

  return (
    <div className="space-y-6">
      <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900">
        <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
        Back to projects
      </Link>

      <PageHeader
        title={project.name}
        description={project.description}
        actions={<ProjectStatusBadge status={project.status} />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="space-y-5 lg:col-span-1">
          <div>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-medium text-zinc-600">Overall progress</span>
              <span className="font-semibold text-zinc-900">{project.progress}%</span>
            </div>
            <ProgressBar value={project.progress} colorClass={project.color} label={`${project.name} progress`} />
          </div>

          <dl className="space-y-4 border-t border-zinc-100 pt-5 text-sm">
            <div className="flex items-center justify-between">
              <dt className="flex items-center gap-2 text-zinc-500">
                <Flag size={15} strokeWidth={2} aria-hidden="true" />
                Priority
              </dt>
              <dd>
                <PriorityBadge priority={project.priority} />
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="flex items-center gap-2 text-zinc-500">
                <CalendarDays size={15} strokeWidth={2} aria-hidden="true" />
                Deadline
              </dt>
              <dd className="text-right">
                <span className="block font-medium text-zinc-900">{formatDate(project.deadline, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                <span className="text-xs text-zinc-500">{describeDeadline(project.deadline)}</span>
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-zinc-500">Tasks completed</dt>
              <dd className="font-medium text-zinc-900">
                {completedCount} of {projectTasks.length}
              </dd>
            </div>
          </dl>
        </Card>

        <section aria-labelledby="project-tasks-heading" className="space-y-3 lg:col-span-2">
          <h2 id="project-tasks-heading" className="text-base font-semibold text-zinc-900">Tasks</h2>
          {projectTasks.length > 0 ? (
            <Card className="p-0">
              <ul className="divide-y divide-zinc-100">
                {projectTasks.map((task) => (
                  <TaskRow key={task.id} task={task} />
                ))}
              </ul>
            </Card>
          ) : (
            <EmptyState title="No tasks yet" message="Tasks added to this project will be listed here." />
          )}
        </section>
      </div>
    </div>
  )
}
