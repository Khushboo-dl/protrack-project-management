import { useEffect, useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import Button from '../components/ui/Button.jsx'
import TextField from '../components/ui/TextField.jsx'
import SegmentedControl from '../components/ui/SegmentedControl.jsx'
import Card from '../components/ui/Card.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import TaskRow from '../components/projects/TaskRow.jsx'
import {
  fetchProjects,
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from '../lib/api.js'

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

const INITIAL_TASK_FORM = {
  title: '',
  projectId: '',
  status: 'todo',
  priority: 'medium',
  dueDate: '',
}

export default function TasksPage() {
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [tasks, setTasks] = useState([])
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
const [formData, setFormData] = useState(INITIAL_TASK_FORM)
const [saving, setSaving] = useState(false)
const [editingTask, setEditingTask] = useState(null)
  useEffect(() => {
  async function loadData() {
    try {
      setLoading(true)

      const [tasksData, projectsData] = await Promise.all([
        fetchTasks(),
        fetchProjects(),
      ])

      setTasks(tasksData)
      setProjects(projectsData)
      setError('')
    } catch (err) {
      console.error(err)
      setError('Unable to load tasks. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  loadData()
}, [])

function handleInputChange(event) {
  const { name, value } = event.target

  setFormData((current) => ({
    ...current,
    [name]: value,
  }))
}

function handleEditTask(task) {
  setEditingTask(task)

  setFormData({
    title: task.title,
    projectId: task.projectId,
    status: task.status,
    priority: task.priority,
    dueDate: task.dueDate,
  })

  setShowForm(true)
}

async function handleDeleteTask(id) {
  const confirmed = window.confirm(
    'Are you sure you want to delete this task?'
  )

  if (!confirmed) return

  try {
    await deleteTask(id)

    setTasks((current) =>
      current.filter((task) => task.id !== id)
    )
  } catch (err) {
    console.error(err)
    setError('Unable to delete task. Please try again.')
  }
}

async function handleToggleTask(task) {
  const newStatus = task.status === 'done' ? 'todo' : 'done'

  try {
    setError('')

    await updateTask(task.id, {
      status: newStatus,
    })

    setTasks((current) =>
      current.map((item) =>
        item.id === task.id
          ? { ...item, status: newStatus }
          : item
      )
    )
  } catch (err) {
    console.error(err)
    setError('Unable to update task status. Please try again.')
  }
}

async function handleCreateTask(event) {
  event.preventDefault()

  try {
    setSaving(true)
    setError('')

    if (editingTask) {
      await updateTask(editingTask.id, formData)
    } else {
      await createTask(formData)
    }

    const updatedTasks = await fetchTasks()
    setTasks(updatedTasks)

    setFormData(INITIAL_TASK_FORM)
    setEditingTask(null)
    setShowForm(false)
  } catch (err) {
    console.error(err)
    setError(err.response?.data?.message || 'Unable to save task.')
  } finally {
    setSaving(false)
  }
}

 const projectNameById = useMemo(
  () => Object.fromEntries(projects.map((project) => [project.id, project.name])),
  [projects],
)

  const visibleTasks = tasks
    .filter((task) => statusFilter === 'all' || task.status === statusFilter)
    .filter((task) => priorityFilter === 'all' || task.priority === priorityFilter)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  return (
    <div className="space-y-6">
      <PageHeader
  title="My Tasks"
  description="All of your tasks across projects, sorted by due date."
  actions={
    <Button icon={Plus} onClick={() => {
  setEditingTask(null)
  setFormData(INITIAL_TASK_FORM)
  setShowForm(true)
}}>
      New task
    </Button>
  }
/>

      {showForm && (
  <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
    <h2 className="mb-4 text-base font-semibold text-zinc-900">
     {editingTask ? 'Edit task' : 'Create a new task'}
    </h2>

    <form onSubmit={handleCreateTask} className="space-y-4">
      <TextField
        label="Task title"
        name="title"
        value={formData.title}
        onChange={handleInputChange}
        placeholder="e.g. Design homepage"
        required
      />

      <label className="block space-y-1.5">
        <span className="text-sm font-medium text-zinc-700">
          Project
        </span>
        <select
          name="projectId"
          value={formData.projectId}
          onChange={handleInputChange}
          required
          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm"
        >
          <option value="">Select a project</option>
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-zinc-700">Status</span>
          <select
            name="status"
            value={formData.status}
            onChange={handleInputChange}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm"
          >
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-zinc-700">Priority</span>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleInputChange}
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>

        <TextField
          label="Due date"
          name="dueDate"
          type="date"
          value={formData.dueDate}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="flex justify-end gap-3">
        <Button
          variant="secondary"
          onClick={() => setShowForm(false)}
          disabled={saving}
        >
          Cancel
        </Button>

        <Button type="submit" disabled={saving || projects.length === 0}>
          {saving
  ? editingTask
    ? 'Saving...'
    : 'Creating...'
  : editingTask
    ? 'Save changes'
    : 'Create task'}
        </Button>
      </div>

      {projects.length === 0 && (
        <p className="text-sm text-amber-700">
          Create a project first before adding tasks.
        </p>
      )}
    </form>
  </div>
)}

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SegmentedControl label="Filter tasks by status" options={STATUS_FILTERS} value={statusFilter} onChange={setStatusFilter} />
        <SegmentedControl label="Filter tasks by priority" options={PRIORITY_FILTERS} value={priorityFilter} onChange={setPriorityFilter} />
      </div>

      <p className="text-sm text-zinc-500" aria-live="polite">
        Showing {visibleTasks.length} of {tasks.length} tasks
      </p>

      {loading ? (
  <p className="text-sm text-zinc-500">Loading tasks...</p>
   ) : error ? (
   <p className="text-sm text-danger-700">{error}</p>
   ) : visibleTasks.length > 0 ? (
        <Card className="p-0">
          <ul className="divide-y divide-zinc-100">
            {visibleTasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                projectName={projectNameById[task.projectId]}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onToggle={handleToggleTask}
/>
            ))}
          </ul>
        </Card>
      ) : (
        <EmptyState title="No tasks match these filters" message="Adjust the status or priority to see more tasks." />
      )}
    </div>
  )
}
