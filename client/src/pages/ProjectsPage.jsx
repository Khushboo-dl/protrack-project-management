
import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import Button from '../components/ui/Button.jsx'
import TextField from '../components/ui/TextField.jsx'
import SegmentedControl from '../components/ui/SegmentedControl.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ProjectCard from '../components/projects/ProjectCard.jsx'
import {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
} from '../lib/api.js'

const STATUS_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'on-hold', label: 'On hold' },
  { value: 'completed', label: 'Completed' },
]

const INITIAL_FORM = {
  name: '',
  description: '',
  status: 'active',
  priority: 'medium',
  deadline: '',
}

export default function ProjectsPage() {
  const [statusFilter, setStatusFilter] = useState('all')
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [saving, setSaving] = useState(false)
  const [editingProject, setEditingProject] = useState(null)

  useEffect(() => {
    async function loadProjects() {
      try {
        setLoading(true)
        const data = await fetchProjects()
        setProjects(data)
        setError('')
      } catch (err) {
        setError('Unable to load projects. Please try again.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  function handleInputChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  async function handleCreateProject(event) {
    event.preventDefault()

    try {
      setSaving(true)
      setError('')

      if (editingProject) {
  const updatedProject = await updateProject(editingProject.id, formData)

  setProjects((current) =>
    current.map((project) =>
      project.id === editingProject.id
        ? {
            ...updatedProject,
            id: updatedProject._id,
            deadline: updatedProject.deadline?.slice(0, 10),
          }
        : project
    )
  )
} else {
  const createdProject = await createProject(formData)

  setProjects((current) => [
    ...current,
    {
      ...createdProject,
      id: createdProject._id,
      deadline: createdProject.deadline?.slice(0, 10),
    },
  ])
}

      setFormData(INITIAL_FORM)
      setEditingProject(null)
      setShowForm(false)
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.message || 'Unable to create project.')
    } finally {
      setSaving(false)
    }
  }
  
function handleEditProject(project) {
  setEditingProject(project)

  setFormData({
    name: project.name,
    description: project.description || '',
    status: project.status,
    priority: project.priority,
    deadline: project.deadline,
  })

  setShowForm(true)
}

  async function handleDeleteProject(id) {
  const confirmed = window.confirm(
    'Are you sure you want to delete this project?'
  )

  if (!confirmed) return

  try {
    await deleteProject(id)

    setProjects((current) =>
      current.filter((project) => project.id !== id)
    )
  } catch (err) {
    console.error(err)
    setError('Unable to delete project. Please try again.')
  }
}

  const visibleProjects = projects
    .filter((project) => statusFilter === 'all' || project.status === statusFilter)
    .sort((a, b) => a.deadline.localeCompare(b.deadline))

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Projects"
        description="Every project you are tracking, sorted by deadline."
        actions={
          <Button icon={Plus} onClick={() => {
             setEditingProject(null)
            setFormData(INITIAL_FORM)
            setShowForm(true) }}>
             New project
          </Button>
        }
      />

      {showForm && (
        <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
         <h2 className="mb-4 text-base font-semibold text-zinc-900">
         {editingProject ? 'Edit project' : 'Create a new project'}
        </h2>

          <form onSubmit={handleCreateProject} className="space-y-4">
            <TextField
              label="Project name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="e.g. Website Redesign"
              required
            />

            <TextField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="What is this project about?"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <label className="block space-y-1.5">
                <span className="text-sm font-medium text-zinc-700">Status</span>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="active">Active</option>
                  <option value="on-hold">On hold</option>
                  <option value="completed">Completed</option>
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
                label="Deadline"
                name="deadline"
                type="date"
                value={formData.deadline}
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
              <Button type="submit" disabled={saving}>
                {saving
                 ? editingProject ? 'Saving...' : 'Creating...'
                 : editingProject ? 'Save changes' : 'Create project'}
              </Button>
            </div>
          </form>
        </div>
      )}

      <SegmentedControl
        label="Filter projects by status"
        options={STATUS_FILTERS}
        value={statusFilter}
        onChange={setStatusFilter}
      />

      {error && <p className="text-sm text-danger-700">{error}</p>}

      {loading ? (
        <p className="text-sm text-zinc-500">Loading projects...</p>
      ) : visibleProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project}onDelete={handleDeleteProject}  onEdit={handleEditProject} />
          ))}
        </div>
      ) : (
        <EmptyState
          title={projects.length === 0 ? 'No projects yet' : 'No projects match this filter'}
          message={projects.length === 0
            ? 'Create your first project to get started.'
            : 'Try a different status to see more projects.'}
        />
      )}
    </div>
  )
}

