# Quick Start Guide

## 🎯 Already Running!

Both servers are currently running:
- **Backend**: http://localhost:5000 ✅
- **Frontend**: http://localhost:3000 ✅

## 🔗 Open the Application

Visit: **http://localhost:3000**

---

## 📂 Project Structure

```
blog-app/
├── README.md              - Complete documentation
├── SETUP_COMPLETE.md      - Detailed setup guide
├── QUICK_START.md         - This file
│
├── backend/
│   ├── server.js          - Express API server
│   ├── package.json       - Backend dependencies
│   └── node_modules/      - Installed packages
│
└── frontend/
    ├── src/
    │   ├── components/     - React components
    │   ├── pages/          - Page components
    │   ├── services/       - API service
    │   ├── lib/            - Utilities & config
    │   ├── App.tsx         - Router
    │   └── main.tsx        - Entry point
    ├── vite.config.ts      - Build config
    ├── tailwind.config.ts  - Styling config
    ├── package.json        - Frontend dependencies
    └── node_modules/       - Installed packages
```

---

## 🚀 Running Servers

### Backend (Already Running)
```bash
cd backend
npm start
# Runs on http://localhost:5000
```

### Frontend (Already Running)
```bash
cd frontend
npm run dev
# Runs on http://localhost:3000
```

### Building for Production
```bash
# Frontend build
cd frontend
npm run build
# Output in frontend/dist/
```

---

## 📡 API Endpoints

### GET /blogs
Get all blogs
```bash
curl http://localhost:5000/blogs
```

### GET /blogs/:id
Get single blog
```bash
curl http://localhost:5000/blogs/1
```

### POST /blogs
Create new blog
```bash
curl -X POST http://localhost:5000/blogs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Blog",
    "category": ["React", "Tips"],
    "description": "Description",
    "content": "Content"
  }'
```

---

## 🧪 Test Features

1. **View Blogs** - Open app, see blog list
2. **Click Blog** - View full content
3. **Create Blog** - Click "New Blog" button
4. **Fill Form** - Add title, categories, content
5. **Publish** - Click "Publish Blog"
6. **See Success** - New blog appears in list

---

## 💡 Key Features

✅ Two-panel responsive layout
✅ Blog list with categories
✅ Detailed blog view
✅ Create new blogs
✅ Real-time query refresh
✅ Loading skeletons
✅ Error handling
✅ Mobile responsive
✅ TanStack Query caching
✅ TypeScript type safety

---

## 📊 Sample Data

6 pre-populated blogs:
1. Getting Started with React 18
2. Tailwind CSS Guide
3. TanStack Query Tutorial
4. Responsive Layouts with Flexbox
5. TypeScript Introduction
6. REST API Best Practices

---

## 🛠️ Technologies Used

**Frontend:**
- React 18
- TypeScript
- Vite
- TanStack Query
- React Router
- Tailwind CSS
- Axios

**Backend:**
- Node.js
- Express
- CORS
- In-memory storage

---

## 📝 File Locations

| Component | Path |
|-----------|------|
| Blog List | `frontend/src/components/BlogList.tsx` |
| Blog Details | `frontend/src/components/BlogDetails.tsx` |
| Create Blog | `frontend/src/components/CreateBlog.tsx` |
| API Service | `frontend/src/services/blogService.ts` |
| Backend API | `backend/server.js` |
| Tailwind Config | `frontend/tailwind.config.ts` |
| Types | `frontend/src/lib/types.ts` |

---

## ✨ Next Steps

1. Test the application at http://localhost:3000
2. Create a new blog using the "New Blog" button
3. View blogs and their details
4. Check console (F12) for any errors
5. Modify styling in `tailwind.config.ts`
6. Add new features as needed

---

## 🎉 You're All Set!

The application is fully functional and ready to use.

Questions? Check:
- `README.md` - Full documentation
- `SETUP_COMPLETE.md` - Detailed setup guide
- Component files in `src/` - See implementation

Happy coding! 🚀
