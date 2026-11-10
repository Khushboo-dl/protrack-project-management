import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Info, LogIn } from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import TextField from '../components/ui/TextField.jsx'
import Card from '../components/ui/Card.jsx'

export default function LoginPage() {
  const navigate = useNavigate()
  const [notice, setNotice] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setNotice('Sign-in is not connected yet. Use the preview dashboard for now.')
  }

  return (
    <Card className="w-full max-w-md p-8">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Welcome back</h1>
        <p className="text-sm text-zinc-500">Sign in to manage your projects and tasks.</p>
      </div>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <TextField label="Email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        <TextField label="Password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required />

        {notice && (
          <p role="status" className="flex items-start gap-2 rounded-lg bg-accent-50 px-3 py-2.5 text-sm text-accent-700 ring-1 ring-inset ring-accent-200">
            <Info size={16} strokeWidth={2} className="mt-0.5 shrink-0" aria-hidden="true" />
            {notice}
          </p>
        )}

        <Button type="submit" icon={LogIn} className="w-full">
          Sign in
        </Button>
      </form>

      <Button variant="secondary" className="mt-3 w-full" onClick={() => navigate('/dashboard')}>
        Continue to preview dashboard
      </Button>

      <p className="mt-6 text-center text-sm text-zinc-500">
        New to ProTrack?{' '}
        <Link to="/register" className="font-medium text-accent-600 hover:text-accent-700">
          Create an account
        </Link>
      </p>
    </Card>
  )
}
