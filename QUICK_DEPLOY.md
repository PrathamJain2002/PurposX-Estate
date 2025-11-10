# Quick Deployment Guide

## 🚀 Fastest Way to Deploy (15 minutes)

### Step 1: Database Setup (5 min)

**Option A: Railway (Easiest)**
1. Go to [railway.app](https://railway.app) and sign up
2. Click "New Project" → "Provision PostgreSQL"
3. Copy the `DATABASE_URL` from Variables tab

**Option B: Supabase (Free)**
1. Go to [supabase.com](https://supabase.com) and create project
2. Go to Settings → Database
3. Copy the connection string

### Step 2: Deploy Backend (5 min)

**Using Railway:**
1. In Railway, click "New" → "GitHub Repo"
2. Select your repository
3. Set **Root Directory** to `backend`
4. Add environment variable:
   - `DATABASE_URL` = (from Step 1)
   - `NODE_ENV` = `production`
   - `PORT` = `5000` (or leave default)
5. Railway auto-deploys! Copy the URL (e.g., `https://your-app.railway.app`)

**Using Render:**
1. Go to [render.com](https://render.com)
2. New → Web Service → Connect GitHub
3. Settings:
   - Root Directory: `backend`
   - Build: `npm install`
   - Start: `npm start`
4. Add `DATABASE_URL` environment variable
5. Deploy!

### Step 3: Run Database Migrations (2 min)

**Using Railway CLI or Dashboard:**
```bash
# Connect to your database and run:
psql $DATABASE_URL -f backend/db/migrations/001_create_properties_table.sql
psql $DATABASE_URL -f backend/db/migrations/002_create_comparisons_table.sql
psql $DATABASE_URL -f backend/db/migrations/004_seed_comprehensive_data.sql
```

**Or use Railway's database dashboard:**
- Go to your PostgreSQL service
- Click "Query" tab
- Copy/paste SQL from migration files

### Step 4: Deploy Frontend (3 min)

**Using Vercel (Recommended):**
1. Go to [vercel.com](https://vercel.com) and sign up
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Create React App
   - **Build Command:** `npm run build`
   - **Output Directory:** `build`
5. Add environment variable:
   - `REACT_APP_API_URL` = `https://your-backend-url.railway.app`
6. Deploy!

**Using Netlify:**
1. Go to [netlify.com](https://netlify.com)
2. "Add new site" → "Import an existing project"
3. Connect GitHub
4. Settings:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `build`
5. Add `REACT_APP_API_URL` environment variable
6. Deploy!

### Step 5: Update CORS (1 min)

In your backend environment variables, add:
- `FRONTEND_URL` = `https://your-frontend.vercel.app`

Or update `backend/server.js` CORS to include your frontend URL.

---

## ✅ Done!

Your app should now be live at:
- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-app.railway.app`

---

## 🐛 Troubleshooting

**CORS Errors?**
- Add `FRONTEND_URL` to backend env vars
- Or update CORS in `backend/server.js`

**Database Connection Failed?**
- Check `DATABASE_URL` is set correctly
- Verify SSL is enabled for production

**Frontend can't reach API?**
- Check `REACT_APP_API_URL` is set
- Verify backend URL is correct
- Check backend is running

---

## 📝 Environment Variables Summary

### Backend:
```
DATABASE_URL=postgresql://...
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-frontend.vercel.app
```

### Frontend:
```
REACT_APP_API_URL=https://your-backend.railway.app
```

---

## 💰 Cost

- **Vercel:** Free
- **Railway:** $5/month (or free trial)
- **Supabase:** Free tier available

**Total: $0-5/month**

