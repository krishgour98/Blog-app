import { useQuery } from '@tanstack/react-query'
import { blogService } from '@/services/blogService'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { CalendarIcon, TagIcon } from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface BlogDetailsProps {
  blogId?: number
}

export function BlogDetails({ blogId }: BlogDetailsProps) {
  const { data: blog, isLoading, error } = useQuery({
    queryKey: ['blog', blogId],
    queryFn: () => blogService.getBlogById(blogId!),
    enabled: !!blogId,
  })

  if (!blogId) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-2xl mb-2">📖</p>
          <p className="text-lg text-accent-300 font-medium">Select a blog to read</p>
          <p className="text-sm text-black mt-2">Choose from the list on the left</p>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-64 w-full rounded-xl" />
        <Skeleton className="h-12 w-3/4 rounded-lg" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-1/2 rounded-lg" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl bg-gradient-to-r from-red-900/50 to-red-800/40 border border-red-500/50 p-6 text-red-200 shadow-glow backdrop-blur-sm">
        <p className="font-semibold flex items-center gap-2">❌ Failed to load blog</p>
        <p className="text-sm text-red-100 mt-2">{error instanceof Error ? error.message : 'Unknown error'}</p>
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="rounded-xl bg-gradient-card border border-accent-500/20 p-8 text-center shadow-dark">
        <p className="text-slate-300 font-medium">Blog not found</p>
      </div>
    )
  }

  return (
    <Card className="h-full overflow-y-auto">
      <div className="aspect-video overflow-hidden rounded-t-xl border-b border-accent-500/10">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>

      <CardHeader className="border-b border-accent-500/10">
        <CardTitle className="text-4xl text-accent-200">{blog.title}</CardTitle>
        
        <div className="flex flex-wrap gap-4 pt-4 text-sm text-slate-300">
          <div className="flex items-center gap-2 bg-primary-300/10 px-3 py-1 rounded-lg border border-accent-500/30">
            <CalendarIcon className="w-4 h-4 text-accent-400" />
            <span>{formatDate(blog.date)}</span>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <TagIcon className="w-4 h-4 text-accent-400" />
            {blog.category.map((cat) => (
              <span
                key={cat}
                className="inline-block bg-gradient-to-r from-accent-600/60 to-accent-500/50 text-accent-100 px-3 py-1 rounded-full text-xs border border-accent-500/50 font-medium"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-primary-300/10 to-accent-500/5 p-5 rounded-xl border border-accent-500/30 backdrop-blur-sm">
            <p className="text-accent-300 font-semibold text-sm mb-3 flex items-center gap-2">✨ Summary</p>
            <p className="text-black leading-relaxed">{blog.description}</p>
          </div>

          <div className="prose prose-sm max-w-none">
            <div className="space-y-4">
              {blog.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-black-300 leading-relaxed whitespace-pre-wrap text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
