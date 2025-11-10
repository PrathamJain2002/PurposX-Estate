# Deployment Guide - PurposX Estate

This guide covers deploying the Property Comparison Module to production.

## Deployment Architecture

```
Frontend (React) → Backend API (Node.js) → PostgreSQL Database
```

## Option 1: Quick Deploy (Recommended for Beginners)

### Frontend: Vercel
### Backend: Railway / Render
### Database: Railway PostgreSQL / Supabase

---

## Option 2: Full Deployment Steps

### Part 1: Database Setup

#### Option A: Railway PostgreSQL (Recommended)
1. Go to [railway.app](https://railway.app)
2. Sign up/login
3. Click "New Project" → "Provision PostgreSQL"
4. Copy the connection string from the Variables tab

#### Option B: Supabase (Free Tier Available)
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string

#### Option C: Render PostgreSQL
1. Go to [render.com](https://render.com)
2. Create new PostgreSQL database
3. Copy the connection string

**After setting up database:**
```bash
# Run migrations using the connection string
psql YOUR_CONNECTION_STRING -f backend/db/migrations/001_create_properties_table.sql
psql YOUR_CONNECTION_STRING -f backend/db/migrations/002_create_comparisons_table.sql
psql YOUR_CONNECTION_STRING -f backend/db/migrations/004_seed_comprehensive_data.sql
```

---

### Part 2: Backend Deployment

#### Option A: Railway (Easiest)

1. **Prepare for deployment:**
   ```bash
   cd backend
   ```

2. **Create `Procfile` in backend folder:**
   ```
   web: node server.js
   ```

3. **Update `package.json` scripts:**
   ```json
   {
     "scripts": {
       "start": "node server.js",
       "dev": "nodemon server.js"
     }
   }
   ```

4. **Deploy:**
   - Go to [railway.app](https://railway.app)
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository
   - Set root directory to `backend`
   - Add environment variables (see below)
   - Railway will auto-deploy

#### Option B: Render

1. Go to [render.com](https://render.com)
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name:** purposx-estate-backend
   - **Root Directory:** backend
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node
5. Add environment variables
6. Deploy

#### Option C: Heroku

1. Install Heroku CLI: [devcenter.heroku.com](https://devcenter.heroku.com/articles/heroku-cli)

2. **Create Heroku app:**
   ```bash
   cd backend
   heroku create purposx-estate-api
   ```

3. **Add PostgreSQL addon:**
   ```bash
   heroku addons:create heroku-postgresql:hobby-dev
   ```

4. **Set environment variables:**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set DB_HOST=...
   # (Heroku sets DB vars automatically from addon)
   ```

5. **Deploy:**
   ```bash
   git push heroku main
   ```

6. **Run migrations:**
   ```bash
   heroku run psql $DATABASE_URL -f db/migrations/001_create_properties_table.sql
   heroku run psql $DATABASE_URL -f db/migrations/002_create_comparisons_table.sql
   heroku run psql $DATABASE_URL -f db/migrations/004_seed_comprehensive_data.sql
   ```

---

### Part 3: Frontend Deployment

#### Option A: Vercel (Recommended - Free & Easy)

1. **Build the frontend:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

3. **Deploy:**
   ```bash
   cd frontend
   vercel
   ```
   - Follow the prompts
   - Set build command: `npm run build`
   - Set output directory: `build`

4. **Or deploy via GitHub:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Set root directory to `frontend`
   - Add environment variables (see below)
   - Deploy

#### Option B: Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub repository
4. Configure:
   - **Base directory:** frontend
   - **Build command:** `npm run build`
   - **Publish directory:** `frontend/build`
5. Add environment variables
6. Deploy

#### Option C: Render

1. Go to [render.com](https://render.com)
2. Click "New" → "Static Site"
3. Connect GitHub repository
4. Configure:
   - **Name:** purposx-estate-frontend
   - **Root Directory:** frontend
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** build
5. Add environment variables
6. Deploy

---

## Environment Variables

### Backend (.env)

```env
PORT=5000
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=your-db-name
DB_USER=your-db-user
DB_PASSWORD=your-db-password
NODE_ENV=production
```

**For Railway/Render:** They provide a `DATABASE_URL` - you can parse it or use a library like `pg-connection-string`.

**Update `backend/db/connection.js` to support DATABASE_URL:**
```javascript
const { Pool } = require('pg');
require('dotenv').config();

let poolConfig;

if (process.env.DATABASE_URL) {
  // For production (Railway, Render, Heroku)
  poolConfig = {
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
  };
} else {
  // For local development
  poolConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'purposx_estate',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
  };
}

const pool = new Pool(poolConfig);
```

### Frontend (.env)

Create `frontend/.env.production`:
```env
REACT_APP_API_URL=https://your-backend-url.railway.app
```

Or for Vercel/Netlify, add in their dashboard:
- `REACT_APP_API_URL` = your backend URL

---

## Production Checklist

### Backend
- [ ] Update CORS to allow frontend domain
- [ ] Set `NODE_ENV=production`
- [ ] Configure database connection
- [ ] Run migrations
- [ ] Seed initial data
- [ ] Test API endpoints

### Frontend
- [ ] Set `REACT_APP_API_URL` to production backend
- [ ] Build production bundle (`npm run build`)
- [ ] Test all features
- [ ] Verify API calls work

### Security
- [ ] Use HTTPS
- [ ] Set secure CORS origins
- [ ] Use environment variables (never commit secrets)
- [ ] Enable database SSL in production

---

## Quick Deploy Script

Create `deploy.sh`:

```bash
#!/bin/bash

echo "🚀 Deploying PurposX Estate..."

# Backend
echo "📦 Building backend..."
cd backend
npm install --production
npm run build

# Frontend  
echo "📦 Building frontend..."
cd ../frontend
npm install
npm run build

echo "✅ Build complete!"
echo "📝 Next steps:"
echo "1. Deploy backend to Railway/Render"
echo "2. Deploy frontend to Vercel/Netlify"
echo "3. Set environment variables"
echo "4. Run database migrations"
```

---

## Testing Production Deployment

1. **Test Backend:**
   ```bash
   curl https://your-backend-url.railway.app/api/health
   curl https://your-backend-url.railway.app/api/properties
   ```

2. **Test Frontend:**
   - Visit your frontend URL
   - Check browser console for errors
   - Test property selection
   - Test comparison features

---

## Troubleshooting

### CORS Errors
Update `backend/server.js`:
```javascript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

### Database Connection Issues
- Check connection string format
- Verify SSL settings for production
- Check firewall/network access

### Build Errors
- Ensure Node.js version matches (check `package.json` engines)
- Clear `node_modules` and reinstall
- Check for missing dependencies

---

## Cost Estimates (Monthly)

### Free Tier Options:
- **Vercel:** Free (frontend)
- **Railway:** $5/month (backend + database) or free trial
- **Render:** Free tier available (with limitations)
- **Supabase:** Free tier (database)

### Paid Options:
- **Heroku:** $7/month (hobby dyno) + $5/month (database)
- **AWS:** Pay-as-you-go
- **DigitalOcean:** $12/month (droplet)

---

## Recommended Stack (Free/Cheap)

1. **Frontend:** Vercel (Free)
2. **Backend:** Railway ($5/month) or Render (Free tier)
3. **Database:** Railway PostgreSQL (included) or Supabase (Free)

**Total: $0-5/month**

---

## Next Steps

1. Choose your hosting providers
2. Set up database
3. Deploy backend
4. Deploy frontend
5. Configure environment variables
6. Run migrations
7. Test everything!

Need help with a specific platform? Let me know!

