import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-slate-900 mb-4">404</h1>
        <p className="text-2xl font-semibold text-slate-700 mb-2">Page Not Found</p>
        <p className="text-slate-600 mb-6">The page you're looking for doesn't exist.</p>
        <Button onClick={() => navigate('/')}>
          Back to Blogs
        </Button>
      </div>
    </div>
  )
}
