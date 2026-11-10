import { useNavigate } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import EmptyState from '../components/ui/EmptyState.jsx'
import Button from '../components/ui/Button.jsx'

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50/60 px-4">
      <div className="w-full max-w-md space-y-6">
        <EmptyState icon={SearchX} title="Page not found" message="The page you are looking for does not exist." />
        <div className="flex justify-center">
          <Button onClick={() => navigate('/dashboard')}>Go to dashboard</Button>
        </div>
      </div>
    </div>
  )
}
