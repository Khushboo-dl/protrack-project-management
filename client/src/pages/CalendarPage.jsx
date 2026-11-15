import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import { fetchProjects, fetchTasks } from '../lib/api.js'
import { addDays, toISODate } from '../utils/dates.js'
import { PRIORITY } from '../utils/constants.js'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MAX_EVENTS_PER_DAY = 3

function buildMonthGrid(viewDate) {
  const firstOfMonth = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1)
  const gridStart = addDays(firstOfMonth, -firstOfMonth.getDay())
  return Array.from({ length: 42 }, (_, index) => addDays(gridStart, index))
}

function buildEventsByDate(projects, tasks) {
  const events = {}

  const add = (iso, event) => {
    if (!iso) return
    events[iso] = [...(events[iso] ?? []), event]
  }

  projects.forEach((project) => {
    add(project.deadline, {
      id: `project-${project.id}`,
      label: project.name,
      kind: 'project',
      priority: project.priority,
    })
  })

  tasks.forEach((task) => {
    add(task.dueDate, {
      id: task.id,
      label: task.title,
      kind: task.status === 'done' ? 'done' : 'task',
      priority: task.priority,
    })
  })

  return events
}

const EVENT_STYLES = {
  project: 'bg-accent-50 text-accent-700 ring-accent-200',
  task: 'bg-white text-zinc-700 ring-zinc-200',
  done: 'bg-zinc-50 text-zinc-400 ring-zinc-200 line-through',
}

export default function CalendarPage() {
  const [viewDate, setViewDate] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })
  const [projects, setProjects] = useState([])
const [tasks, setTasks] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')

useEffect(() => {
  async function loadCalendarData() {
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
      setError('Unable to load calendar data.')
    } finally {
      setLoading(false)
    }
  }

  loadCalendarData()
}, []) 

  const days = useMemo(() => buildMonthGrid(viewDate), [viewDate])
 const eventsByDate = useMemo(
  () => buildEventsByDate(projects, tasks),
  [projects, tasks],
)
  const todayISO = toISODate(new Date())
  const monthLabel = viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  const shiftMonth = (offset) => {
    setViewDate((current) => new Date(current.getFullYear(), current.getMonth() + offset, 1))
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Calendar"
        description="Project deadlines and task due dates on one timeline."
        actions={
          <div className="flex items-center gap-2">
            <Button variant="secondary" icon={ChevronLeft} onClick={() => shiftMonth(-1)} aria-label="Previous month" className="px-2.5" />
            <span className="min-w-36 text-center text-sm font-semibold text-zinc-900">{monthLabel}</span>
            <Button variant="secondary" icon={ChevronRight} onClick={() => shiftMonth(1)} aria-label="Next month" className="px-2.5" />
          </div>
        }
      />

      <div className="flex flex-wrap gap-4 text-xs text-zinc-500">
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-accent-200" aria-hidden="true" />Project deadline</span>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm border border-zinc-300 bg-white" aria-hidden="true" />Task due</span>
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-zinc-200" aria-hidden="true" />Completed task</span>
      </div>

      {loading ? (
  <p className="text-sm text-zinc-500">Loading calendar...</p>
) : error ? (
  <p className="text-sm text-red-600">{error}</p>
) : (

      <Card className="overflow-hidden p-0">
        <div className="grid grid-cols-7 border-b border-zinc-200 bg-zinc-50">
          {WEEKDAYS.map((day) => (
            <div key={day} className="px-2 py-2.5 text-center text-xs font-semibold uppercase tracking-wide text-zinc-500">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {days.map((date) => {
            const iso = toISODate(date)
            const isCurrentMonth = date.getMonth() === viewDate.getMonth()
            const isToday = iso === todayISO
            const dayEvents = eventsByDate[iso] ?? []
            const hiddenCount = dayEvents.length - MAX_EVENTS_PER_DAY

            return (
              <div
                key={iso}
                className={`min-h-24 border-b border-r border-zinc-100 p-1.5 transition-colors duration-150 hover:bg-zinc-50 sm:min-h-28 sm:p-2 ${
                  isCurrentMonth ? 'bg-white' : 'bg-zinc-50/60'
                }`}
              >
                <span
                  className={`mb-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                    isToday
                      ? 'bg-accent-600 text-white'
                      : isCurrentMonth
                        ? 'text-zinc-900'
                        : 'text-zinc-400'
                  }`}
                >
                  {date.getDate()}
                </span>
                <ul className="space-y-1">
                  {dayEvents.slice(0, MAX_EVENTS_PER_DAY).map((event) => (
                    <li
                      key={event.id}
                      title={`${event.label} (${PRIORITY[event.priority].label} priority)`}
                      className={`truncate rounded px-1.5 py-0.5 text-[11px] font-medium ring-1 ring-inset ${EVENT_STYLES[event.kind]}`}
                    >
                      {event.label}
                    </li>
                  ))}
                  {hiddenCount > 0 && (
                    <li className="px-1.5 text-[11px] font-medium text-zinc-500">+{hiddenCount} more</li>
                  )}
                </ul>
              </div>
            )
          })}
        </div>
      </Card>
      )}


    </div>
  )
}
