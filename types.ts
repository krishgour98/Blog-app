export type Blog = {
  id: number
  title: string
  category: string[]
  description: string
  date: string
  coverImage: string
  content: string
}

export type CreateBlogRequest = Omit<Blog, 'id' | 'date'> & {
  category: string | string[]
}

export type ApiResponse<T = unknown> = {
  success: boolean
  data?: T
  message?: string
  count?: number
}
