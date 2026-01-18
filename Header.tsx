import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Plus } from 'lucide-react'

export function Header() {
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-primary-100 via-primary-200 to-primary-300 border-b border-accent-500/30 shadow-glow backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => navigate('/')}
        >
          <div className="text-3xl filter drop-shadow-lg animate-bounce" style={{animationDuration: '2s'}}>📝</div>
          <div>
            <h1 className="text-2xl font-bold text-accent-700">BlogHub</h1>
            <p className="text-xs text-primary-700 font-medium">Modern Blog Platform</p>
          </div>
        </div>

        <Button
          onClick={() => navigate('/create')}
          className="flex items-center gap-2 bg-gradient-accent hover:shadow-glow-lg transition-all duration-300 transform hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          New Blog
        </Button>
      </div>
    </header>
  )
}
