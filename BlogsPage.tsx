import { useState } from 'react'
import { BlogList } from '@/components/BlogList'
import { BlogDetails } from '@/components/BlogDetails'
import type { Blog } from '@/lib/types'

export function BlogsPage() {
  const [selectedBlog, setSelectedBlog] = useState<Blog | undefined>()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-screen overflow-hidden pt-0 px-4 py-6">
      {/* Left Panel - Blog List */}
      <div className="lg:col-span-1 overflow-y-auto p-6 bg-gradient-card border border-accent-500/20 rounded-xl shadow-dark backdrop-blur-sm">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-accent-300">📚 Latest Blogs</h2>
          <p className="text-sm text-white mt-2 font-medium">Explore our collection of articles</p>
        </div>
        <BlogList
          onSelectBlog={setSelectedBlog}
          selectedBlogId={selectedBlog?.id}
        />
      </div>

      {/* Right Panel - Blog Details */}
      <div className="lg:col-span-2 overflow-y-auto p-6 rounded-xl">
        {selectedBlog ? (
          <BlogDetails blogId={selectedBlog.id} />
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center bg-gradient-card border border-accent-500/20 p-12 rounded-2xl shadow-dark backdrop-blur-sm">
              <div className="text-7xl mb-4 animate-pulse">📖</div>
              <h3 className="text-3xl font-bold text-accent-300">Welcome to BlogHub</h3>
              <p className="text-white mt-3 font-medium">Select a blog from the list to start reading</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
