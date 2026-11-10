import { useEffect, useState } from 'react'
import { CircleCheck, CircleX, LoaderCircle } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import Card from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import TextField from '../components/ui/TextField.jsx'
import { fetchServerHealth } from '../lib/api.js'

const PREFERENCE_OPTIONS = [
  { key: 'deadlineReminders', label: 'Deadline reminders', description: 'Get reminded before a project or task is due.' },
  { key: 'weeklySummary', label: 'Weekly summary', description: 'A short recap of your progress each Monday.' },
  { key: 'compactCards', label: 'Compact project cards', description: 'Show less detail on project cards.' },
]

const CONNECTION_VIEW = {
  checking: { label: 'Checking server...', icon: LoaderCircle, className: 'text-zinc-500', spin: true },
  connected: { label: 'Server connected', icon: CircleCheck, className: 'text-success-700', spin: false },
  unreachable: { label: 'Server not reachable', icon: CircleX, className: 'text-danger-700', spin: false },
}

function ServerConnectionStatus() {
  const [status, setStatus] = useState('checking')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let isActive = true
    setStatus('checking')

    fetchServerHealth()
      .then((data) => {
        if (isActive) setStatus(data?.status === 'ok' ? 'connected' : 'unreachable')
      })
      .catch(() => {
        if (isActive) setStatus('unreachable')
      })

    return () => {
      isActive = false
    }
  }, [attempt])

  const view = CONNECTION_VIEW[status]
  const Icon = view.icon

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <Icon size={20} strokeWidth={2} className={`${view.className} ${view.spin ? 'animate-spin' : ''}`} aria-hidden="true" />
        <div>
          <p className={`text-sm font-medium ${view.className}`}>{view.label}</p>
          <p className="text-xs text-zinc-500">Checks the ProTrack API health endpoint.</p>
        </div>
      </div>
      <Button variant="secondary" onClick={() => setAttempt((count) => count + 1)} disabled={status === 'checking'}>
        Check again
      </Button>
    </div>
  )
}

function PreferenceToggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-medium text-zinc-900">{label}</p>
        <p className="text-xs text-zinc-500">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
          checked ? 'bg-accent-600' : 'bg-zinc-200'
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  )
}

export default function SettingsPage() {
  const [preferences, setPreferences] = useState({
    deadlineReminders: true,
    weeklySummary: false,
    compactCards: false,
  })

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your profile, preferences, and connection." />

      <Card className="space-y-5">
        <div>
          <h2 className="text-base font-semibold text-zinc-900">Profile</h2>
          <p className="text-sm text-zinc-500">Your name and email address.</p>
        </div>
        <form className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
          <TextField label="Full name" type="text" defaultValue="Preview user" />
          <TextField label="Email" type="email" defaultValue="preview@example.com" />
          <div className="flex items-center justify-between gap-3 sm:col-span-2">
            <p className="text-xs text-zinc-500">Saving profile changes arrives with accounts in a later step.</p>
            <Button type="submit" disabled>
              Save changes
            </Button>
          </div>
        </form>
      </Card>

      <Card>
        <div className="mb-2">
          <h2 className="text-base font-semibold text-zinc-900">Preferences</h2>
          <p className="text-sm text-zinc-500">Changes here apply to this session only for now.</p>
        </div>
        <div className="divide-y divide-zinc-100">
          {PREFERENCE_OPTIONS.map((option) => (
            <PreferenceToggle
              key={option.key}
              label={option.label}
              description={option.description}
              checked={preferences[option.key]}
              onChange={(value) => setPreferences((current) => ({ ...current, [option.key]: value }))}
            />
          ))}
        </div>
      </Card>

      <Card>
        <div className="mb-4">
          <h2 className="text-base font-semibold text-zinc-900">Connection</h2>
          <p className="text-sm text-zinc-500">Confirms the ProTrack server is responding.</p>
        </div>
        <ServerConnectionStatus />
      </Card>
    </div>
  )
}
