import axios from 'axios'
import type { Blog, CreateBlogRequest, ApiResponse } from '@/lib/types'

const API_BASE_URL = 'http://localhost:5000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const blogService = {
  // Get all blogs
  getBlogs: async (): Promise<Blog[]> => {
    const response = await api.get<ApiResponse<Blog[]>>('/blogs')
    return response.data.data || []
  },

  // Get a single blog by ID
  getBlogById: async (id: number): Promise<Blog> => {
    const response = await api.get<ApiResponse<Blog>>(`/blogs/${id}`)
    return response.data.data!
  },

  // Create a new blog
  createBlog: async (blog: CreateBlogRequest): Promise<Blog> => {
    const response = await api.post<ApiResponse<Blog>>('/blogs', blog)
    return response.data.data!
  },

  // Delete a blog by ID
  deleteBlog: async (id: number): Promise<Blog> => {
    const response = await api.delete<ApiResponse<Blog>>(`/blogs/${id}`)
    return response.data.data!
  },
}

export default api
