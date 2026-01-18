# Code Reference Guide

## Key Implementation Snippets

### 1. API Service (blogService.ts)

```typescript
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
  // Get all blogs with caching
  getBlogs: async (): Promise<Blog[]> => {
    const response = await api.get<ApiResponse<Blog[]>>('/blogs')
    return response.data.data || []
  },

  // Get single blog by ID
  getBlogById: async (id: number): Promise<Blog> => {
    const response = await api.get<ApiResponse<Blog>>(`/blogs/${id}`)
    return response.data.data!
  },

  // Create new blog
  createBlog: async (blog: CreateBlogRequest): Promise<Blog> => {
    const response = await api.post<ApiResponse<Blog>>('/blogs', blog)
    return response.data.data!
  },
}
```

**Key Features:**
- Typed API responses
- Proper error handling
- Reusable functions
- Centralized configuration

---

### 2. BlogList Component

```typescript
import { useQuery } from '@tanstack/react-query'
import { blogService } from '@/services/blogService'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import type { Blog } from '@/lib/types'

interface BlogListProps {
  onSelectBlog: (blog: Blog) => void
  selectedBlogId?: number
}

export function BlogList({ onSelectBlog, selectedBlogId }: BlogListProps) {
  const { data: blogs = [], isLoading, error } = useQuery({
    queryKey: ['blogs'],
    queryFn: () => blogService.getBlogs(),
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
      <div className="rounded-lg bg-red-50 p-4 text-red-700">
        <p className="font-semibold">Failed to load blogs</p>
        <p className="text-sm">{error instanceof Error ? error.message : 'Unknown error'}</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {blogs.map((blog) => (
        <Card
          key={blog.id}
          className={`cursor-pointer transition-all ${
            selectedBlogId === blog.id
              ? 'bg-accent-50 ring-2 ring-accent-500'
              : 'hover:shadow-md'
          }`}
          onClick={() => onSelectBlog(blog)}
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-lg line-clamp-2">{blog.title}</CardTitle>
            <div className="flex flex-wrap gap-1 pt-2">
              {blog.category.map((cat) => (
                <span key={cat} className="inline-block bg-accent-100 text-accent-700 text-xs px-2 py-1 rounded-full">
                  {cat}
                </span>
              ))}
            </div>
          </CardHeader>
          <CardContent className="pb-0">
            <CardDescription className="line-clamp-2">
              {blog.description}
            </CardDescription>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
```

**Key Features:**
- TanStack Query useQuery hook
- Loading skeleton UI
- Error handling
- Responsive card selection
- Category badges

---

### 3. CreateBlog Component with Mutation

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { blogService } from '@/services/blogService'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'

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
      // Invalidate and refetch blog list
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
      // Reset form
      setFormData({ title: '', description: '', content: '', category: '', coverImage: '' })
      onSuccess?.()
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.description.trim()) {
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
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Error handling */}
      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-700">
          <p className="font-medium text-sm">Error creating blog</p>
        </div>
      )}

      {/* Success notification */}
      {isSuccess && (
        <div className="p-3 rounded-lg bg-green-50 text-green-700">
          <p className="font-medium text-sm">Blog created successfully!</p>
        </div>
      )}

      {/* Form fields */}
      <div>
        <label className="text-sm font-medium">Title *</label>
        <Input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter blog title"
          required
        />
      </div>

      {/* More fields... */}

      <Button
        type="submit"
        disabled={isPending || !formData.title.trim()}
        className="w-full"
      >
        {isPending ? 'Publishing...' : 'Publish Blog'}
      </Button>
    </form>
  )
}
```

**Key Features:**
- useMutation hook
- Form validation
- Query invalidation for cache refresh
- Loading, error, and success states
- Type-safe form handling

---

### 4. Backend API Endpoints

```typescript
// GET /blogs - Return all blogs
app.get('/blogs', (req, res) => {
  res.json({
    success: true,
    data: blogs,
    count: blogs.length
  });
});

// GET /blogs/:id - Get single blog
app.get('/blogs/:id', (req, res) => {
  const { id } = req.params;
  const blog = blogs.find(b => b.id === parseInt(id));

  if (!blog) {
    return res.status(404).json({
      success: false,
      message: 'Blog not found'
    });
  }

  res.json({
    success: true,
    data: blog
  });
});

// POST /blogs - Create new blog
app.post('/blogs', (req, res) => {
  const { title, category, description, coverImage, content } = req.body;

  // Validation
  if (!title || !category || !description || !content) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields'
    });
  }

  const newBlog = {
    id: nextId++,
    title,
    category: Array.isArray(category) ? category : [category],
    description,
    date: new Date().toISOString(),
    coverImage: coverImage || 'https://...',
    content
  };

  blogs.push(newBlog);

  res.status(201).json({
    success: true,
    message: 'Blog created successfully',
    data: newBlog
  });
});
```

**Key Features:**
- RESTful endpoints
- Proper HTTP status codes
- Input validation
- Error responses
- Consistent response format

---

### 5. Router Setup (App.tsx)

```typescript
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { BlogsPage } from '@/pages/BlogsPage'
import { CreateBlogPage } from '@/pages/CreateBlogPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<BlogsPage />} />
          <Route path="/create" element={<CreateBlogPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
```

**Key Features:**
- Client-side routing
- Layout wrapper
- 404 handling
- Clean route structure

---

### 6. Query Client Configuration

```typescript
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,  // 5 minutes cache
      retry: 1,                   // Retry failed requests once
    },
    mutations: {
      retry: 1,
    },
  },
})
```

Used in main.tsx:
```typescript
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@/lib/queryClient'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>,
)
```

**Key Features:**
- Centralized cache configuration
- 5-minute stale time for optimization
- Automatic retry logic
- Global settings for all queries

---

### 7. TypeScript Types Definition

```typescript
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
```

**Key Features:**
- Full type safety
- Reusable types
- Proper type composition
- API response typing

---

### 8. Tailwind Configuration

```typescript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f8fafc',
          600: '#475569',
          900: '#0f172a',
        },
        accent: {
          50: '#faf5ff',
          500: '#a855f7',
          700: '#7e22ce',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

**Key Features:**
- Custom color palette
- Font family configuration
- Responsive design utilities
- Plugin support

---

### 9. Custom UI Components Example (Button)

```typescript
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none disabled:opacity-50"

    const variants = {
      default: "bg-accent-600 text-white hover:bg-accent-700",
      secondary: "bg-slate-200 text-slate-900 hover:bg-slate-300",
      outline: "border border-slate-200 bg-white hover:bg-slate-50",
      ghost: "hover:bg-slate-100",
    }

    const sizes = {
      default: "h-10 px-4 py-2 text-sm",
      sm: "h-8 px-3 py-1 text-xs",
      lg: "h-12 px-8 py-3 text-base",
    }

    return (
      <button
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
```

**Key Features:**
- Variant system
- Size options
- Composable styling
- Accessibility support
- forwardRef for flexibility

---

### 10. Two-Panel Layout (BlogsPage)

```typescript
export function BlogsPage() {
  const [selectedBlog, setSelectedBlog] = useState<Blog | undefined>()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-screen overflow-hidden">
      {/* Left Panel (30%) */}
      <div className="lg:col-span-1 overflow-y-auto p-6 bg-white border-r border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Latest Blogs</h2>
        <BlogList
          onSelectBlog={setSelectedBlog}
          selectedBlogId={selectedBlog?.id}
        />
      </div>

      {/* Right Panel (70%) */}
      <div className="lg:col-span-2 overflow-y-auto p-6 bg-slate-50">
        {selectedBlog ? (
          <BlogDetails blogId={selectedBlog.id} />
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <h3 className="text-2xl font-semibold">Welcome to Our Blog</h3>
              <p className="text-slate-600">Select a blog to start reading</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
```

**Key Features:**
- Responsive grid layout
- Mobile-first approach
- Two-panel design
- Proper overflow handling
- State management for selection

---

## Common Patterns Used

### Pattern 1: TanStack Query useQuery
```typescript
const { data, isLoading, error } = useQuery({
  queryKey: ['unique-key'],
  queryFn: () => apiFunction(),
})
```

### Pattern 2: TanStack Query useMutation
```typescript
const { mutate, isPending, error, isSuccess } = useMutation({
  mutationFn: (data) => apiFunction(data),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['key'] })
  },
})
```

### Pattern 3: Conditional Rendering
```typescript
if (isLoading) return <Skeleton />
if (error) return <ErrorMessage />
return <Content />
```

### Pattern 4: Error Handling
```typescript
{error && (
  <div className="p-3 rounded-lg bg-red-50 text-red-700">
    <p>{error.message}</p>
  </div>
)}
```

### Pattern 5: Form Submission
```typescript
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  if (validation) {
    mutate(formData)
  }
}
```

---

## Testing the API

### Using curl

```bash
# Get all blogs
curl http://localhost:5000/blogs

# Get single blog
curl http://localhost:5000/blogs/1

# Create new blog
curl -X POST http://localhost:5000/blogs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Blog",
    "category": ["Test"],
    "description": "Test description",
    "content": "Test content"
  }'
```

### Using JavaScript/Fetch
```javascript
// Get blogs
fetch('http://localhost:5000/blogs')
  .then(res => res.json())
  .then(data => console.log(data))

// Create blog
fetch('http://localhost:5000/blogs', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Test',
    category: ['Test'],
    description: 'Desc',
    content: 'Content'
  })
})
```

---

## Performance Tips

1. **Use React.memo for expensive components**
```typescript
export const BlogCard = React.memo(({ blog }: Props) => (...))
```

2. **Use useMemo for expensive calculations**
```typescript
const sortedBlogs = useMemo(() => 
  blogs.sort((a, b) => new Date(b.date) - new Date(a.date)),
  [blogs]
)
```

3. **Use useCallback for event handlers**
```typescript
const handleClick = useCallback(() => {...}, [dependency])
```

4. **Optimize images**
```typescript
<img 
  src={coverImage} 
  alt={title}
  loading="lazy"
  decoding="async"
/>
```

5. **Use virtualization for large lists**
```typescript
// Consider react-window for 1000+ items
```

---

## Common Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| CORS Error | Frontend and backend on different origins | Enable CORS in backend |
| 404 Not Found | Endpoint doesn't exist | Check URL spelling |
| Network Error | Backend not running | Start backend server |
| Type Error | Wrong prop types | Check TypeScript types |
| Query Failed | Data fetching error | Check error message and API |

---

This reference guide covers all major implementation details of the blog application!
