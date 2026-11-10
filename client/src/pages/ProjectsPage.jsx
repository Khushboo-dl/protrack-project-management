import { useState } from 'react'
import { Plus } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import Button from '../components/ui/Button.jsx'
import SegmentedControl from '../components/ui/SegmentedControl.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ProjectCard from '../components/projects/ProjectCard.jsx'
import { sampleProjects } from '../data/sampleData.js'

const STATUS_FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'on-hold', label: 'On hold' },
  { value: 'completed', label: 'Completed' },
]

export default function ProjectsPage() {
  const [statusFilter, setStatusFilter] = useState('all')

  const visibleProjects = sampleProjects
    .filter((project) => statusFilter === 'all' || project.status === statusFilter)
    .sort((a, b) => a.deadline.localeCompare(b.deadline))

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Projects"
        description="Every project you are tracking, sorted by deadline."
        actions={
          <Button icon={Plus} disabled title="Creating projects arrives in a later step">
            New project
          </Button>
        }
      />

      <SegmentedControl
        label="Filter projects by status"
        options={STATUS_FILTERS}
        value={statusFilter}
        onChange={setStatusFilter}
      />

      {visibleProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <EmptyState title="No projects match this filter" message="Try a different status to see more projects." />
      )}
    </div>
  )
}
