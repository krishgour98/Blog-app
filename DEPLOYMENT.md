# Deployment & Configuration Guide

## Environment Setup

### Backend Environment Variables

Create `.env` file in `backend/` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

Update `server.js` to use environment variables:

```javascript
import dotenv from 'dotenv'
dotenv.config()

const PORT = process.env.PORT || 5000
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000'

app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}))
```

### Frontend Environment Variables

Create `.env` file in `frontend/` directory:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5000
VITE_APP_NAME=BlogHub
```

Update `blogService.ts`:

```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'
```

---

## Development Setup

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
# Add dotenv if using env files
npm install dotenv
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Start Development Servers

**Backend (Terminal 1):**
```bash
cd backend
npm run dev  # Use: "dev": "node --watch server.js"
```

**Frontend (Terminal 2):**
```bash
cd frontend
npm run dev
```

### 3. Access Application

Open in browser: `http://localhost:3000`

---

## Production Build

### Backend Deployment

**Option 1: Deploy to Heroku**

```bash
# Install Heroku CLI
# heroku login
# heroku create your-blog-app

# Update Procfile
echo "web: node server.js" > Procfile

# Deploy
git push heroku main
```

**Option 2: Deploy to DigitalOcean/Linode**

```bash
# SSH into server
ssh root@your-server-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repo
git clone your-repo
cd blog-app/backend

# Install dependencies
npm install --production

# Start with PM2
npm install -g pm2
pm2 start server.js --name "blog-api"
pm2 startup
pm2 save
```

### Frontend Build

**Build for Production:**

```bash
cd frontend
npm run build

# Output in frontend/dist/
```

**Option 1: Deploy to Vercel**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
# Select frontend directory when prompted
```

**Option 2: Deploy to Netlify**

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=frontend/dist
```

**Option 3: Deploy to GitHub Pages**

```bash
# Add to vite.config.ts
export default defineConfig({
  base: '/blog-app/',
  ...
})

# Build
npm run build

# Deploy to gh-pages branch
```

**Option 4: Self-hosted (Nginx)**

```bash
# SSH into server
ssh root@your-server-ip

# Install Nginx
sudo apt-get update
sudo apt-get install -y nginx

# Copy build files
scp -r frontend/dist/* root@your-server-ip:/var/www/html/blog

# Configure Nginx
sudo nano /etc/nginx/sites-available/default

# Add location block:
location / {
    root /var/www/html/blog;
    try_files $uri $uri/ /index.html;
}

# Restart Nginx
sudo systemctl restart nginx
```

---

## Docker Deployment

### Backend Docker Setup

Create `backend/Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY server.js .

EXPOSE 5000

CMD ["node", "server.js"]
```

Create `backend/docker-compose.yml`:

```yaml
version: '3.8'

services:
  api:
    build: .
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - PORT=5000
```

Run:
```bash
cd backend
docker-compose up -d
```

### Full Stack Docker Setup

Create `docker-compose.yml` at root:

```yaml
version: '3.8'

services:
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - VITE_API_BASE_URL=http://backend:5000
    depends_on:
      - backend

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - PORT=5000

```

Run:
```bash
docker-compose up -d
```

---

## SSL/HTTPS Configuration

### Using Let's Encrypt with Nginx

```bash
# Install Certbot
sudo apt-get install -y certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --standalone -d yourdomain.com

# Update Nginx config
sudo nano /etc/nginx/sites-available/default

# Add SSL configuration:
server {
    listen 443 ssl;
    server_name yourdomain.com;
    
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    location / {
        root /var/www/html/blog;
        try_files $uri $uri/ /index.html;
    }
}

# Redirect HTTP to HTTPS
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}

# Restart Nginx
sudo systemctl restart nginx
```

---

## Monitoring & Logging

### Backend Logging

Install Winston:
```bash
npm install winston
```

Add to `server.js`:
```javascript
import winston from 'winston'

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
})

app.get('/blogs', (req, res) => {
  logger.info('Fetched all blogs')
  res.json({ success: true, data: blogs })
})
```

### Performance Monitoring

Install New Relic (optional):
```bash
npm install newrelic
```

### Error Tracking

Integrate Sentry:
```bash
npm install @sentry/node
```

---

## Database Migration (Future)

When ready to add a database:

### MongoDB Setup

```javascript
import mongoose from 'mongoose'

await mongoose.connect(process.env.MONGODB_URI)

const blogSchema = new mongoose.Schema({
  title: String,
  category: [String],
  description: String,
  date: Date,
  coverImage: String,
  content: String
})

const Blog = mongoose.model('Blog', blogSchema)
```

### PostgreSQL Setup

```bash
npm install pg sequelize
```

```javascript
import { Sequelize, DataTypes } from 'sequelize'

const sequelize = new Sequelize(process.env.DATABASE_URL)

const Blog = sequelize.define('Blog', {
  title: DataTypes.STRING,
  category: DataTypes.JSON,
  description: DataTypes.TEXT,
  date: DataTypes.DATE,
  coverImage: DataTypes.STRING,
  content: DataTypes.TEXT
})
```

---

## Performance Optimization

### Frontend Optimization

1. **Enable gzip compression**
```javascript
// vite.config.ts
import compression from 'vite-plugin-compression'

export default {
  plugins: [
    compression()
  ]
}
```

2. **Image optimization**
```bash
npm install sharp vite-plugin-sharp
```

3. **Code splitting**
```typescript
// App.tsx
const BlogsPage = lazy(() => import('./pages/BlogsPage'))
const CreateBlogPage = lazy(() => import('./pages/CreateBlogPage'))

<Suspense fallback={<Skeleton />}>
  <Routes>
    <Route path="/" element={<BlogsPage />} />
  </Routes>
</Suspense>
```

### Backend Optimization

1. **Add caching headers**
```javascript
app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    res.set('Cache-Control', 'public, max-age=300') // 5 minutes
  }
  next()
})
```

2. **Add compression middleware**
```bash
npm install compression
```

```javascript
import compression from 'compression'
app.use(compression())
```

3. **Database indexing** (when using database)
```javascript
db.createIndex('blogs', { title: 1 })
db.createIndex('blogs', { category: 1 })
```

---

## Security Best Practices

### Input Validation

```javascript
import { body, validationResult } from 'express-validator'

app.post('/blogs', [
  body('title').trim().isLength({ min: 3, max: 200 }),
  body('description').trim().isLength({ min: 10, max: 500 }),
  body('category').isArray(),
  body('content').trim().isLength({ min: 50 })
], (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }
  // Process request
})
```

### Rate Limiting

```bash
npm install express-rate-limit
```

```javascript
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
})

app.use('/api/', limiter)
```

### CORS Configuration

```javascript
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
```

### API Security Headers

```javascript
import helmet from 'helmet'

app.use(helmet())
```

---

## Troubleshooting Deployment

### Issue: CORS Error
**Solution:** 
- Check `CORS_ORIGIN` environment variable
- Verify frontend and backend URLs match
- Check browser console for specific error

### Issue: 404 Frontend Routes
**Solution (Nginx):**
```nginx
try_files $uri $uri/ /index.html;
```

**Solution (Vercel):** Add `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Issue: API Timeouts
**Solution:**
- Check backend is running
- Increase timeout values
- Check network connectivity

### Issue: Database Connection Failed
**Solution:**
- Verify connection string
- Check database is running
- Verify credentials

---

## Monitoring Checklist

- [ ] Uptime monitoring enabled
- [ ] Error tracking configured
- [ ] Performance metrics recorded
- [ ] Database backups scheduled
- [ ] SSL certificates auto-renewing
- [ ] Logs being collected
- [ ] CDN configured (optional)
- [ ] Analytics enabled

---

## Backup & Recovery

### Database Backup (MongoDB)

```bash
# Backup
mongodump --uri=mongodb://localhost:27017/blog_app --out=./backups

# Restore
mongorestore --uri=mongodb://localhost:27017/blog_app ./backups/blog_app
```

### File Backup

```bash
# Backup production files
tar -czf backup-$(date +%Y%m%d).tar.gz /var/www/html/blog

# Store in cloud (AWS S3)
aws s3 cp backup-*.tar.gz s3://my-backups/blog-app/
```

---

## Scaling Considerations

1. **Load Balancing** - Use Nginx or HAProxy
2. **Database Replication** - Set up master-slave
3. **Caching** - Implement Redis
4. **CDN** - Use Cloudflare or AWS CloudFront
5. **Containerization** - Use Docker + Kubernetes
6. **Auto-scaling** - Configure in cloud provider

---

This deployment guide covers everything needed to take the blog app from development to production!
