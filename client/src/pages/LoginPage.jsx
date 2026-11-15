
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Info, LogIn } from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import TextField from '../components/ui/TextField.jsx'
import Card from '../components/ui/Card.jsx'
import { loginUser } from '../lib/api.js'

export default function LoginPage() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setNotice('')
    setLoading(true)

    try {
      const data = await loginUser({ email, password })

      localStorage.setItem('protrack_token', data.token)
      localStorage.setItem('protrack_user', JSON.stringify(data.user))

      navigate('/dashboard')
    } catch (error) {
      setNotice(
        error.response?.data?.message || 'Unable to sign in. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md p-8">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Welcome back
        </h1>
        <p className="text-sm text-zinc-500">
          Sign in to manage your projects and tasks.
        </p>
      </div>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <TextField
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {notice && (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-lg bg-accent-50 px-3 py-2.5 text-sm text-accent-700 ring-1 ring-inset ring-accent-200"
          >
            <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            {notice}
          </p>
        )}

        <Button
          type="submit"
          icon={LogIn}
          className="w-full"
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-500">
        New to ProTrack?{' '}
        <Link
          to="/register"
          className="font-medium text-accent-600 hover:text-accent-700"
        >
          Create an account
        </Link>
      </p>
    </Card>
  )
}
