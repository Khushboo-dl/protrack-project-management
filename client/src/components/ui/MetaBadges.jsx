import Badge from './Badge.jsx'
import { PRIORITY, PROJECT_STATUS, TASK_STATUS } from '../../utils/constants.js'

export function ProjectStatusBadge({ status }) {
  const meta = PROJECT_STATUS[status]
  return <Badge className={meta.className}>{meta.label}</Badge>
}

export function TaskStatusBadge({ status }) {
  const meta = TASK_STATUS[status]
  return <Badge className={meta.className}>{meta.label}</Badge>
}

export function PriorityBadge({ priority }) {
  const meta = PRIORITY[priority]
  return (
    <Badge className={meta.className}>
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} aria-hidden="true" />
      {meta.label}
    </Badge>
  )
}
