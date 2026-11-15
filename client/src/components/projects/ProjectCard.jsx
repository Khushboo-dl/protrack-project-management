import { Link } from 'react-router-dom'
import { CalendarDays, Trash2, Pencil } from 'lucide-react'
import Card from '../ui/Card.jsx'
import ProgressBar from '../ui/ProgressBar.jsx'
import { PriorityBadge, ProjectStatusBadge } from '../ui/MetaBadges.jsx'
import { describeDeadline, formatDate } from '../../utils/dates.js'


export default function ProjectCard({ project, onDelete , onEdit}) {
  return (
    <div className="relative">
     <Link to={`/projects/${project.id}`} className="group  block focus:outline-none">
      <Card className="h-full transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-zinc-300 group-hover:shadow-md group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-accent-500">
        <div className="flex items-start justify-between gap-3 pr-24">
         <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${project.color}`} aria-hidden="true" />
         <div className="flex flex-wrap justify-end gap-2">
           <ProjectStatusBadge status={project.status} />
          </div>
       </div>

        <h3 className="mt-4 text-base font-semibold text-zinc-900 group-hover:text-accent-700">
          {project.name}
        </h3>
        <p className="mt-1 line-clamp-2 min-h-10 text-sm text-zinc-500">{project.description}</p>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-zinc-600">Progress</span>
            <span className="font-semibold text-zinc-900">{project.progress}%</span>
          </div>
          <ProgressBar value={project.progress} colorClass={project.color} label={`${project.name} progress`} />
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
          <PriorityBadge priority={project.priority} />
          <span className="flex items-center gap-1.5 text-xs text-zinc-500">
            <CalendarDays size={14} strokeWidth={2} aria-hidden="true" />
            {formatDate(project.deadline)} · {describeDeadline(project.deadline)}
          </span>
        </div>
      </Card>
      </Link>

  <div className="absolute right-3 top-3 z-10 flex items-center gap-1">
  <button
    type="button"
    onClick={() => onEdit?.(project)}
    aria-label={`Edit ${project.name}`}
    title="Edit project"
    className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-blue-50 hover:text-blue-600"
  >
    <Pencil size={16} />
  </button>

  <button
    type="button"
    onClick={() => onDelete?.(project.id)}
    aria-label={`Delete ${project.name}`}
    title="Delete project"
    className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600"
  >
    <Trash2 size={16} />
  </button>
</div>
</div>
  )
}
