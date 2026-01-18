# Blog Application Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         WEB BROWSER                              │
│                    http://localhost:3000                         │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (React + Vite)                       │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                        Header                              │ │
│  │  Logo                    BlogHub                   New Blog│ │
│  │                                                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                             │                                    │
│                             ▼                                    │
│  ┌──────────────────┬──────────────────────────────────────────┐ │
│  │                  │                                          │ │
│  │   BlogList       │        BlogDetails                      │ │
│  │  (30% width)     │        (70% width)                      │ │
│  │                  │                                          │ │
│  │ - Blog Cards     │ - Cover Image                           │ │
│  │ - Categories     │ - Title                                 │ │
│  │ - Title          │ - Categories & Date                     │ │
│  │ - Description    │ - Full Content                          │ │
│  │ - Click to       │ - Loading State                         │ │
│  │   Select         │ - Error Handling                        │ │
│  │                  │                                          │ │
│  │ TanStack Query   │ TanStack Query                          │ │
│  │ useQuery()       │ useQuery()                              │ │
│  │                  │                                          │ │
│  └──────────────────┴──────────────────────────────────────────┘ │
│                             │                                    │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │            CreateBlogPage (Modal/Full Page)               │ │
│  │                                                            │ │
│  │  - Title Input                                            │ │
│  │  - Description Textarea                                   │ │
│  │  - Categories Input                                       │ │
│  │  - Cover Image URL Input                                  │ │
│  │  - Content Textarea                                       │ │
│  │  - Submit Button                                          │ │
│  │                                                            │ │
│  │  TanStack Query useMutation() for POST                    │ │
│  └────────────────────────────────────────────────────────────┘ │
│                             │                                    │
│              ┌──────────────┴──────────────┐                    │
│              │                             │                    │
│         Axios Instance             Query Client                 │
│     (blogService.ts)            (queryClient.ts)               │
│                                                                 │
└────────────────────────────┬─────────────────────────────────────┘
                             │
                    HTTP (REST API)
                             │
                 ┌───────────┼───────────┐
                 │           │           │
            GET /blogs   GET /blogs/:id  POST /blogs
                 │           │           │
                 ▼           ▼           ▼
┌─────────────────────────────────────────────────────────────────┐
│                  BACKEND (Node.js + Express)                     │
│                   http://localhost:5000                          │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │              Express Server (server.js)                    │ │
│  │                                                            │ │
│  │  ┌──────────────────────────────────────────────────────┐ │ │
│  │  │ Router                                               │ │ │
│  │  │                                                      │ │ │
│  │  │ GET /blogs                                          │ │ │
│  │  │   └─ Return all blogs from in-memory storage        │ │ │
│  │  │                                                      │ │ │
│  │  │ GET /blogs/:id                                      │ │ │
│  │  │   └─ Find and return single blog by ID              │ │ │
│  │  │                                                      │ │ │
│  │  │ POST /blogs                                         │ │ │
│  │  │   ├─ Validate request body                          │ │ │
│  │  │   ├─ Create new blog object                         │ │ │
│  │  │   ├─ Auto-increment ID                              │ │ │
│  │  │   └─ Store in memory & return response              │ │ │
│  │  │                                                      │ │ │
│  │  └──────────────────────────────────────────────────────┘ │ │
│  │                                                            │ │
│  │  ┌──────────────────────────────────────────────────────┐ │ │
│  │  │ In-Memory Database                                   │ │ │
│  │  │                                                      │ │ │
│  │  │ blogs = [                                           │ │ │
│  │  │   {                                                 │ │ │
│  │  │     id: 1,                                          │ │ │
│  │  │     title: "Blog Title",                            │ │ │
│  │  │     category: ["React", "Tips"],                    │ │ │
│  │  │     description: "...",                             │ │ │
│  │  │     date: "2026-01-15T10:30:00Z",                   │ │ │
│  │  │     coverImage: "https://...",                      │ │ │
│  │  │     content: "..."                                  │ │ │
│  │  │   },                                                │ │ │
│  │  │   ... 5 more blogs                                  │ │ │
│  │  │ ]                                                   │ │ │
│  │  │                                                      │ │ │
│  │  └──────────────────────────────────────────────────────┘ │ │
│  │                                                            │ │
│  │  ┌──────────────────────────────────────────────────────┐ │ │
│  │  │ Middleware                                           │ │ │
│  │  │                                                      │ │ │
│  │  │ - CORS (enabled for frontend)                        │ │ │
│  │  │ - JSON body parser                                   │ │ │
│  │  │ - Error handler                                      │ │ │
│  │  │                                                      │ │ │
│  │  └──────────────────────────────────────────────────────┘ │ │
│  │                                                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Load Blogs (GET /blogs)
```
User Opens App
     │
     ▼
BlogsPage Component Mounts
     │
     ▼
useQuery(['blogs'], blogService.getBlogs)
     │
     ▼
HTTP GET http://localhost:5000/blogs
     │
     ▼
Server Returns All Blogs
     │
     ▼
TanStack Query Caches Data
     │
     ▼
BlogList Component Renders with Data
     │
     ▼
Display Blog Cards in List
```

### 2. View Blog Details (GET /blogs/:id)
```
User Clicks Blog in List
     │
     ▼
onSelectBlog(blog) Called
     │
     ▼
BlogDetails Component Mounts
     │
     ▼
useQuery(['blog', blogId], blogService.getBlogById)
     │
     ▼
HTTP GET http://localhost:5000/blogs/1
     │
     ▼
Server Returns Full Blog
     │
     ▼
TanStack Query Caches Data
     │
     ▼
BlogDetails Component Renders
     │
     ▼
Display Full Blog Content on Right Panel
```

### 3. Create Blog (POST /blogs)
```
User Clicks "New Blog" Button
     │
     ▼
Navigate to /create
     │
     ▼
CreateBlogPage Loads
     │
     ▼
User Fills Form (title, categories, content, etc.)
     │
     ▼
User Clicks "Publish Blog"
     │
     ▼
Form Validation Passes
     │
     ▼
useMutation(blogService.createBlog) Executes
     │
     ▼
HTTP POST http://localhost:5000/blogs
Request Body: { title, category, description, content, coverImage }
     │
     ▼
Server Validates Data
     │
     ▼
Server Creates New Blog (auto-increment ID)
     │
     ▼
Server Stores in Memory
     │
     ▼
Server Returns Created Blog
     │
     ▼
Mutation Success Callback
     │
     ▼
queryClient.invalidateQueries(['blogs'])
     │
     ▼
BlogList Query Refetches
     │
     ▼
Show Success Message
     │
     ▼
Auto-Redirect to Home
     │
     ▼
New Blog Appears in List
```

## Component Hierarchy

```
App (Router)
 │
 ├─ Layout
 │   ├─ Header
 │   │   └─ New Blog Button → /create
 │   │
 │   └─ Routes
 │       │
 │       ├─ / (BlogsPage)
 │       │   │
 │       │   ├─ BlogList (Left Panel)
 │       │   │   └─ Map blogs → Card components
 │       │   │       ├─ Category badges
 │       │   │       ├─ Title
 │       │   │       └─ Description
 │       │   │
 │       │   └─ BlogDetails (Right Panel)
 │       │       ├─ Cover Image
 │       │       ├─ Title
 │       │       ├─ Meta (Date, Categories)
 │       │       └─ Content
 │       │
 │       ├─ /create (CreateBlogPage)
 │       │   └─ CreateBlog
 │       │       ├─ Title Input
 │       │       ├─ Description Textarea
 │       │       ├─ Categories Input
 │       │       ├─ Cover Image Input
 │       │       ├─ Content Textarea
 │       │       └─ Submit Button
 │       │
 │       └─ * (NotFoundPage)
 │           └─ 404 Message
 │
 └─ QueryClientProvider
     └─ Cache & Background Sync
```

## Technology Layer Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                      User Interface Layer                         │
│                                                                   │
│  React Components │ Tailwind CSS │ Lucide Icons                   │
└──────────────────────────────────────────────────────────────────┘
                            │
┌──────────────────────────────────────────────────────────────────┐
│                    State Management Layer                         │
│                                                                   │
│  TanStack Query (React Query)                                     │
│  - useQuery() for data fetching                                   │
│  - useMutation() for mutations                                    │
│  - Cache management                                               │
│  - Background synchronization                                     │
└──────────────────────────────────────────────────────────────────┘
                            │
┌──────────────────────────────────────────────────────────────────┐
│                    API Service Layer                              │
│                                                                   │
│  Axios HTTP Client                                                │
│  - blogService.ts                                                 │
│  - API functions                                                  │
│  - Error handling                                                 │
└──────────────────────────────────────────────────────────────────┘
                            │
                  (HTTP REST API)
                            │
┌──────────────────────────────────────────────────────────────────┐
│                    Backend API Layer                              │
│                                                                   │
│  Express.js Router & Middleware                                   │
│  - Route handlers                                                 │
│  - Request validation                                             │
│  - CORS support                                                   │
└──────────────────────────────────────────────────────────────────┘
                            │
┌──────────────────────────────────────────────────────────────────┐
│                     Data Layer                                    │
│                                                                   │
│  In-Memory Storage (JavaScript Array)                             │
│  - Blogs array                                                    │
│  - Auto-increment ID counter                                      │
└──────────────────────────────────────────────────────────────────┘
```

## File Dependencies

```
main.tsx
 │
 ├─ import App from './App'
 │   │
 │   └─ App.tsx
 │       │
 │       ├─ Layout.tsx
 │       │   ├─ Header.tsx
 │       │   │   └─ Button.tsx
 │       │   │
 │       │   └─ Routes
 │       │       │
 │       │       ├─ BlogsPage.tsx
 │       │       │   ├─ BlogList.tsx
 │       │       │   │   ├─ Card.tsx
 │       │       │   │   └─ Skeleton.tsx
 │       │       │   │
 │       │       │   └─ BlogDetails.tsx
 │       │       │       ├─ Card.tsx
 │       │       │       └─ Skeleton.tsx
 │       │       │
 │       │       ├─ CreateBlogPage.tsx
 │       │       │   └─ CreateBlog.tsx
 │       │       │       ├─ Button.tsx
 │       │       │       ├─ Input.tsx
 │       │       │       └─ Textarea.tsx
 │       │       │
 │       │       └─ NotFoundPage.tsx
 │       │           └─ Button.tsx
 │
 └─ import QueryClientProvider from '@tanstack/react-query'
     │
     ├─ queryClient.ts (QueryClient config)
     │
     ├─ blogService.ts (API calls via axios)
     │   │
     │   ├─ types.ts (TypeScript interfaces)
     │   │
     │   └─ utils.ts (Helper functions)
     │
     └─ index.css (Global styles)
```

## Performance Optimizations

```
User loads app
     │
     ▼
Fetch /blogs ──────┐
                   │ (Display skeleton)
                   │ (Cache for 5 mins)
                   ▼
            User sees list

User clicks blog
     │
     ▼
Fetch /blogs/:id ─┐
                  │ (Show loading state)
                  │ (Cache for 5 mins)
                  ▼
           User sees details

(Within 5 mins)
User clicks another blog
     │
     ▼
Check cache ─┐
             ├─ If found: Display instantly (no loading)
             └─ If expired: Fetch fresh data
```

---

## Summary

This architecture provides:
- ✅ Separation of concerns
- ✅ Reusable components
- ✅ Efficient data fetching
- ✅ Type safety
- ✅ Error handling
- ✅ Responsive design
- ✅ Fast performance
- ✅ Scalability for future features
