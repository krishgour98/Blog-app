import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory blog storage
let blogs = [
  {
    id: 1,
    title: "Getting Started with React 18",
    category: ["React", "JavaScript"],
    description: "Learn the fundamentals of React 18 and its new features like concurrent rendering and automatic batching.",
    date: "2026-01-15T10:30:00Z",
    coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop",
    content: "React 18 introduces several groundbreaking features that improve performance and developer experience. Concurrent rendering allows React to prepare multiple versions of your UI without blocking the main thread. This means your app remains responsive even during large updates.\n\nAutomatic batching is another significant improvement. In React 17, only events could be batched. React 18 extends this to all state updates, including those in promises and timers.\n\nSuspense is no longer experimental. You can now use it to handle code splitting and data fetching. The useTransition and useDeferredValue hooks give you fine-grained control over rendering priority.\n\nStart building with React 18 today to leverage these powerful new capabilities!"
  },
  {
    id: 2,
    title: "Tailwind CSS: Utility-First CSS Framework",
    category: ["CSS", "Design"],
    description: "Discover how Tailwind CSS can accelerate your styling workflow with utility-first approach.",
    date: "2026-01-14T14:20:00Z",
    coverImage: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=800&h=400&fit=crop",
    content: "Tailwind CSS has revolutionized the way we approach styling in modern web development. Instead of writing custom CSS classes, you compose styles using pre-defined utility classes.\n\nThe utility-first approach eliminates decision fatigue. You don't need to name classes or maintain separate CSS files. Everything is right in your HTML.\n\nWith Tailwind's configuration system, you can customize colors, spacing, and other design tokens to match your brand. The PurgeCSS optimization ensures your final bundle only includes styles you actually use.\n\nResponsive design is built-in. Use prefixes like md:, lg:, and xl: to apply different styles at different breakpoints. Dark mode support is also first-class.\n\nTailwind has become the go-to CSS framework for thousands of projects worldwide. Its learning curve is gentle, and the productivity gains are substantial."
  },
  {
    id: 3,
    title: "TanStack Query: Data Fetching Revolution",
    category: ["React", "Data Fetching"],
    description: "Master TanStack Query (React Query) for powerful and efficient data synchronization.",
    date: "2026-01-13T09:15:00Z",
    coverImage: "https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=800&h=400&fit=crop",
    content: "TanStack Query (formerly React Query) is a library for fetching, caching, and updating asynchronous data in React applications. It removes the complexity of managing server state.\n\nBefore TanStack Query, developers had to manage loading states, error states, caching, and synchronization manually using useState and useEffect. This often led to bugs and performance issues.\n\nWith useQuery, you define what data you want, and TanStack Query handles fetching, caching, and background synchronization. The library automatically deduplicates requests and manages cache invalidation.\n\nUseMutation makes handling POST, PUT, and DELETE requests straightforward. You can easily handle loading states, errors, and success callbacks.\n\nThe DevTools provide incredible insight into your queries, making debugging trivial. You can see the exact state of every query in your application.\n\nAdopt TanStack Query to reduce boilerplate and focus on building features. Your application will be faster and more maintainable."
  },
  {
    id: 4,
    title: "Building Responsive Layouts with Flexbox",
    category: ["CSS", "Web Design"],
    description: "Master Flexbox to create flexible and responsive layouts without complexity.",
    date: "2026-01-12T16:45:00Z",
    coverImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop",
    content: "Flexbox is a powerful CSS layout module that makes creating responsive layouts intuitive. Understanding flex containers and flex items is essential for modern web development.\n\nWhen you set display: flex on a container, all direct children become flex items. They automatically align based on the flex-direction property, which can be row or column.\n\nThe justify-content property aligns items along the main axis, while align-items aligns them along the cross axis. These properties eliminate the need for complex hacks and workarounds.\n\nFlex grow, shrink, and basis properties give you granular control over how items grow and shrink. You can create layouts that adapt beautifully to any screen size.\n\nCombine Flexbox with media queries for fully responsive designs. Most modern layouts can be built with Flexbox alone, without needing CSS Grid.\n\nMaster Flexbox fundamentals and you'll be able to build any layout you can imagine. It's one of the most important skills in modern CSS."
  },
  {
    id: 5,
    title: "TypeScript: Type Safety in JavaScript",
    category: ["TypeScript", "JavaScript"],
    description: "Explore how TypeScript brings static typing and improved developer experience to JavaScript.",
    date: "2026-01-11T11:30:00Z",
    coverImage: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=800&h=400&fit=crop",
    content: "TypeScript is a superset of JavaScript that adds static typing. It compiles to plain JavaScript, so it runs anywhere JavaScript runs.\n\nThe primary benefit of TypeScript is catching errors at compile time rather than runtime. Type checking prevents many common bugs before they reach production.\n\nTypeScript provides excellent IDE support. Auto-completion, refactoring, and navigation work seamlessly when you have proper type information.\n\nInterfaces and types allow you to define the shape of your data. This makes it easy to understand what properties an object should have and what methods it should implement.\n\nGenerics enable you to write reusable code that works with multiple types. You can create flexible components and utilities without sacrificing type safety.\n\nWhile there's a learning curve, the productivity gains and reduced bugs make TypeScript worth the investment. Start small and gradually add types to your existing JavaScript code."
  },
  {
    id: 6,
    title: "REST API Design Best Practices",
    category: ["Backend", "API Design"],
    description: "Learn how to design RESTful APIs that are intuitive, scalable, and maintainable.",
    date: "2026-01-10T13:20:00Z",
    coverImage: "https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=800&h=400&fit=crop",
    content: "REST (Representational State Transfer) is an architectural style for designing networked applications. Following REST principles leads to APIs that are intuitive and scalable.\n\nResources are the core of REST. Each resource should have a unique URI. For example, /blogs for the collection and /blogs/123 for a specific blog.\n\nHTTP methods correspond to actions. GET retrieves data, POST creates data, PUT updates entire resources, PATCH updates partial resources, and DELETE removes data.\n\nStatus codes communicate the result of an API request. 200 OK for success, 201 Created for resource creation, 400 Bad Request for client errors, and 500 Server Error for server issues.\n\nVersioning your API is important. Use /v1/, /v2/ in your URLs to maintain backward compatibility when you need to make breaking changes.\n\nPagination, filtering, and sorting make your API practical for real-world use. Always paginate large result sets to manage performance.\n\nFollow these principles and you'll create APIs that developers love to use."
  }
];

let nextId = 7;

// Routes

// GET /blogs - Get all blogs
app.get('/blogs', (req, res) => {
  res.json({
    success: true,
    data: blogs,
    count: blogs.length
  });
});

// GET /blogs/:id - Get a single blog by ID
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

// POST /blogs - Create a new blog
app.post('/blogs', (req, res) => {
  const { title, category, description, coverImage, content } = req.body;

  // Validation
  if (!title || !category || !description || !content) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: title, category, description, content'
    });
  }

  const newBlog = {
    id: nextId++,
    title,
    category: Array.isArray(category) ? category : [category],
    description,
    date: new Date().toISOString(),
    coverImage: coverImage || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
    content
  };

  blogs.push(newBlog);

  res.status(201).json({
    success: true,
    message: 'Blog created successfully',
    data: newBlog
  });
});

// DELETE /blogs/:id - Delete a blog by ID
app.delete('/blogs/:id', (req, res) => {
  const { id } = req.params;
  const blogIndex = blogs.findIndex(b => b.id === parseInt(id));

  if (blogIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Blog not found'
    });
  }

  const deletedBlog = blogs.splice(blogIndex, 1);

  res.json({
    success: true,
    message: 'Blog deleted successfully',
    data: deletedBlog[0]
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Blog API server running on http://localhost:${PORT}`);
  console.log(`Available endpoints:`);
  console.log(`  GET    http://localhost:${PORT}/blogs`);
  console.log(`  GET    http://localhost:${PORT}/blogs/:id`);
  console.log(`  POST   http://localhost:${PORT}/blogs`);
  console.log(`  DELETE http://localhost:${PORT}/blogs/:id`);
});
