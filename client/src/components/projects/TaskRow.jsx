import { Circle, CircleCheck, CircleDot } from 'lucide-react'
import { PriorityBadge } from '../ui/MetaBadges.jsx'
import { formatDate, describeDeadline } from '../../utils/dates.js'

const STATUS_ICON = {
  todo: { icon: Circle, className: 'text-zinc-400' },
  'in-progress': { icon: CircleDot, className: 'text-accent-600' },
  done: { icon: CircleCheck, className: 'text-success-500' },
}

export default function TaskRow({ task, projectName }) {
  const { icon: StatusIcon, className: iconClass } = STATUS_ICON[task.status]
  const isDone = task.status === 'done'

  return (
    <li className="flex items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-zinc-50">
      <StatusIcon size={18} strokeWidth={2} className={`shrink-0 ${iconClass}`} aria-label={task.status} />
      <div className="min-w-0 flex-1">
        <p className={`truncate text-sm font-medium ${isDone ? 'text-zinc-400 line-through' : 'text-zinc-900'}`}>
          {task.title}
        </p>
        {projectName && <p className="truncate text-xs text-zinc-500">{projectName}</p>}
      </div>
      <PriorityBadge priority={task.priority} />
      <div className="hidden w-28 shrink-0 text-right sm:block">
        <p className="text-xs font-medium text-zinc-700">{formatDate(task.dueDate)}</p>
        {!isDone && <p className="text-xs text-zinc-500">{describeDeadline(task.dueDate)}</p>}
      </div>
    </li>
  )
}
