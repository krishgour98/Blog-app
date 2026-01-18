import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CreateBlog } from '@/components/CreateBlog'
import { Button } from '@/components/ui/Button'
import { ArrowLeft } from 'lucide-react'

export function CreateBlogPage() {
  const navigate = useNavigate()
  const [showSuccess, setShowSuccess] = useState(false)

  const handleSuccess = () => {
    setShowSuccess(true)
    setTimeout(() => {
      navigate('/')
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-4 bg-black text-white hover:bg-gray-800"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blogs
          </Button>
          <h1 className="text-3xl font-bold text-slate-900">Create New Blog Post</h1>
          <p className="text-black mt-1">Share your thoughts with the world</p>
        </div>

        <CreateBlog onSuccess={handleSuccess} />

        {showSuccess && (
          <div className="mt-4 p-4 rounded-lg bg-green-50 text-green-700 text-center">
            Blog created successfully! Redirecting...
          </div>
        )}
      </div>
    </div>
  )
}
