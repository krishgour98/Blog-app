import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { blogService } from '@/services/blogService'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { Trash2 } from 'lucide-react'
import type { Blog } from '@/lib/types'

interface BlogListProps {
  onSelectBlog: (blog: Blog) => void
  selectedBlogId?: number
}

export function BlogList({ onSelectBlog, selectedBlogId }: BlogListProps) {
  const queryClient = useQueryClient()
  const { data: blogs = [], isLoading, error } = useQuery({
    queryKey: ['blogs'],
    queryFn: () => blogService.getBlogs(),
  })

  const { mutate: deleteBlog, isPending: isDeleting } = useMutation({
    mutationFn: (id: number) => blogService.deleteBlog(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    },
  })

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl bg-gradient-to-r from-red-900/50 to-red-800/40 border border-red-500/50 p-4 text-red-200 shadow-glow backdrop-blur-sm">
        <p className="font-semibold flex items-center gap-2">❌ Failed to load blogs</p>
        <p className="text-sm text-red-100 mt-2">{error instanceof Error ? error.message : 'Unknown error'}</p>
      </div>
    )
  }

  if (blogs.length === 0) {
    return (
      <div className="rounded-xl bg-gradient-card border border-accent-500/20 p-8 text-center shadow-dark">
        <p className="text-blue-200 text-lg font-medium">📚 No blogs available yet.</p>
        <p className="text-blue-400 mt-2">Create your first blog to get started!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {blogs.map((blog) => (
        <Card
          key={blog.id}
          className={`transition-all duration-300 transform ${
            selectedBlogId === blog.id
              ? 'bg-gradient-to-r from-accent-500/30 to-accent-600/20 ring-2 ring-accent-500 shadow-glow scale-102'
              : 'hover:shadow-glow hover:border-accent-500/60 hover:scale-101'
          }`}
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onSelectBlog(blog)}>
                <CardTitle className="text-lg line-clamp-2 text-white">{blog.title}</CardTitle>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  if (confirm('Are you sure you want to delete this blog?')) {
                    deleteBlog(blog.id)
                  }
                }}
                disabled={isDeleting}
                className="flex-shrink-0 p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors disabled:opacity-50"
                title="Delete blog"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {blog.category.map((cat) => (
                <span
                  key={cat}
                  className="inline-block bg-gradient-to-r from-accent-600/60 to-accent-500/50 text-black text-xs px-3 py-1 rounded-full border border-accent-500/50 font-medium"
                >
                  {cat}
                </span>
              ))}
            </div>
          </CardHeader>
          <CardContent className="pb-0">
            <CardDescription 
              className="line-clamp-2 text-black-300 cursor-pointer"
              onClick={() => onSelectBlog(blog)}
            >
              {blog.description}
            </CardDescription>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
