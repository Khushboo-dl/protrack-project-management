import { Circle, CircleCheck, CircleDot, Pencil, Trash2 } from 'lucide-react'
import { PriorityBadge } from '../ui/MetaBadges.jsx'
import { formatDate, describeDeadline } from '../../utils/dates.js'

const STATUS_ICON = {
  todo: { icon: Circle, className: 'text-zinc-400' },
  'in-progress': { icon: CircleDot, className: 'text-accent-600' },
  done: { icon: CircleCheck, className: 'text-success-500' },
}

export default function TaskRow({ task, projectName, onEdit, onDelete , onToggle  }) {
  const { icon: StatusIcon, className: iconClass } = STATUS_ICON[task.status]
  const isDone = task.status === 'done'

  return (
    <li className="flex items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-zinc-50">
      <button
  type="button"
  onClick={() => onToggle?.(task)}
  title={isDone ? 'Mark as to do' : 'Mark as completed'}
  aria-label={isDone ? `Mark ${task.title} as to do` : `Mark ${task.title} as completed`}
  className="shrink-0 rounded-full transition hover:scale-110"
>
  <StatusIcon
    size={20}
    strokeWidth={2}
    className={iconClass}
  />
</button>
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

<div className="flex shrink-0 items-center gap-1">
  <button
    type="button"
    onClick={() => onEdit?.(task)}
    title="Edit task"
    aria-label={`Edit ${task.title}`}
    className="rounded-lg p-2 text-zinc-400 hover:bg-blue-50 hover:text-blue-600"
  >
    <Pencil size={16} />
  </button>

  <button
    type="button"
    onClick={() => onDelete?.(task.id)}
    title="Delete task"
    aria-label={`Delete ${task.title}`}
    className="rounded-lg p-2 text-zinc-400 hover:bg-red-50 hover:text-red-600"
  >
    <Trash2 size={16} />
  </button>
</div>
    </li>
  )
}
