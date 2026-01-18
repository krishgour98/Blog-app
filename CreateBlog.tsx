import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { blogService } from '@/services/blogService'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { AlertCircle, CheckCircle, Loader } from 'lucide-react'
import type { CreateBlogRequest } from '@/lib/types'

interface CreateBlogProps {
  onSuccess?: () => void
}

export function CreateBlog({ onSuccess }: CreateBlogProps) {
  const queryClient = useQueryClient()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    category: '',
    coverImage: '',
  })

  const { mutate: createBlog, isPending, error, isSuccess } = useMutation({
    mutationFn: (data: CreateBlogRequest) => blogService.createBlog(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
      setFormData({ title: '', description: '', content: '', category: '', coverImage: '' })
      onSuccess?.()
    },
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title.trim() || !formData.description.trim() || !formData.content.trim() || !formData.category.trim()) {
      return
    }

    createBlog({
      title: formData.title,
      description: formData.description,
      content: formData.content,
      category: formData.category.split(',').map((c) => c.trim()),
      coverImage: formData.coverImage || undefined,
    })
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-black">Create New Blog</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5 text-black">
          {error && (
            <div className="flex items-start gap-3 p-3 rounded-lg bg-red-50 text-red-700">
              <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">Error creating blog</p>
                <p className="text-sm">{error instanceof Error ? error.message : 'Unknown error'}</p>
              </div>
            </div>
          )}

          {isSuccess && (
            <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50 text-green-700">
              <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">Blog created successfully!</p>
                <p className="text-sm">Your blog has been published.</p>
              </div>
            </div>
          )}

          {/* Title */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-black">Title *</label>
            <Input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter blog title"
              required
              className="text-black"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-black">Description *</label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write a short summary of your blog"
              required
              className="text-black min-h-[100px]"
            />
          </div>

          {/* Categories */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-black">Categories (comma-separated) *</label>
            <Input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g., React, JavaScript, Tips"
              required
              className="text-black"
            />
          </div>

          {/* Cover Image */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-black">Cover Image URL</label>
            <Input
              type="url"
              name="coverImage"
              value={formData.coverImage}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg (optional)"
              className="text-black"
            />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-black">Content *</label>
            <Textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your blog content here. You can use multiple paragraphs separated by blank lines."
              required
              className="text-black min-h-[250px]"
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={
              isPending ||
              !formData.title.trim() ||
              !formData.description.trim() ||
              !formData.content.trim() ||
              !formData.category.trim()
            }
            className="w-full bg-black text-white hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isPending ? (
              <>
                <Loader className="w-4 h-4 mr-2 animate-spin" />
                Publishing...
              </>
            ) : (
              'Publish Blog'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
