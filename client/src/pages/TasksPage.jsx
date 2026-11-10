import { useMemo, useState } from 'react'
import PageHeader from '../components/ui/PageHeader.jsx'
import SegmentedControl from '../components/ui/SegmentedControl.jsx'
import Card from '../components/ui/Card.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import TaskRow from '../components/projects/TaskRow.jsx'
import { sampleProjects, sampleTasks } from '../data/sampleData.js'

const STATUS_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'todo', label: 'To do' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
]

const PRIORITY_FILTERS = [
  { value: 'all', label: 'Any priority' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
]

export default function TasksPage() {
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')

  const projectNameById = useMemo(
    () => Object.fromEntries(sampleProjects.map((project) => [project.id, project.name])),
    [],
  )

  const visibleTasks = sampleTasks
    .filter((task) => statusFilter === 'all' || task.status === statusFilter)
    .filter((task) => priorityFilter === 'all' || task.priority === priorityFilter)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Tasks"
        description="All of your tasks across projects, sorted by due date."
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SegmentedControl label="Filter tasks by status" options={STATUS_FILTERS} value={statusFilter} onChange={setStatusFilter} />
        <SegmentedControl label="Filter tasks by priority" options={PRIORITY_FILTERS} value={priorityFilter} onChange={setPriorityFilter} />
      </div>

      <p className="text-sm text-zinc-500" aria-live="polite">
        Showing {visibleTasks.length} of {sampleTasks.length} tasks
      </p>

      {visibleTasks.length > 0 ? (
        <Card className="p-0">
          <ul className="divide-y divide-zinc-100">
            {visibleTasks.map((task) => (
              <TaskRow key={task.id} task={task} projectName={projectNameById[task.projectId]} />
            ))}
          </ul>
        </Card>
      ) : (
        <EmptyState title="No tasks match these filters" message="Adjust the status or priority to see more tasks." />
      )}
    </div>
  )
}
