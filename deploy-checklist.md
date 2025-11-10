# Deployment Checklist

Use this checklist to ensure everything is ready for deployment.

## Pre-Deployment

### Code Preparation
- [ ] All code committed to Git
- [ ] No sensitive data in code (use env variables)
- [ ] `.env` files in `.gitignore`
- [ ] Test locally - everything works
- [ ] Build frontend successfully (`npm run build`)

### Database
- [ ] Database provider chosen (Railway/Supabase/Render)
- [ ] Database created and connection string copied
- [ ] Migration files ready
- [ ] Seed data ready

### Backend
- [ ] `DATABASE_URL` or individual DB vars ready
- [ ] `NODE_ENV=production` set
- [ ] CORS configured for frontend URL
- [ ] `Procfile` created (for Heroku/Railway)
- [ ] Port uses `process.env.PORT` (for cloud platforms)

### Frontend
- [ ] `REACT_APP_API_URL` set to backend URL
- [ ] Production build tested locally
- [ ] All API calls use environment variable

## Deployment Steps

### Database
- [ ] Database provisioned
- [ ] Connection string saved
- [ ] Migrations run (tables created)
- [ ] Seed data inserted
- [ ] Database accessible from backend

### Backend Deployment
- [ ] Repository connected to hosting platform
- [ ] Root directory set to `backend`
- [ ] Environment variables added
- [ ] Build/start commands configured
- [ ] Deployed successfully
- [ ] Health check endpoint works: `/api/health`
- [ ] Properties endpoint works: `/api/properties`

### Frontend Deployment
- [ ] Repository connected to hosting platform
- [ ] Root directory set to `frontend`
- [ ] Build command: `npm run build`
- [ ] Output directory: `build`
- [ ] Environment variables added (`REACT_APP_API_URL`)
- [ ] Deployed successfully
- [ ] Frontend loads without errors

## Post-Deployment Testing

### Backend Tests
- [ ] `GET /api/health` returns 200
- [ ] `GET /api/properties` returns properties
- [ ] `GET /api/properties/:id` works
- [ ] `POST /api/properties/compare` works
- [ ] `POST /api/comparisons/save` works
- [ ] `GET /api/comparisons/share/:id` works

### Frontend Tests
- [ ] Page loads
- [ ] Properties display correctly
- [ ] Can select properties
- [ ] Comparison charts render
- [ ] Comparison table displays
- [ ] Share functionality works
- [ ] Save functionality works
- [ ] No console errors
- [ ] No CORS errors

### Integration Tests
- [ ] Frontend can fetch properties from backend
- [ ] Comparison data loads correctly
- [ ] Charts display with data
- [ ] Share links work
- [ ] Saved comparisons persist

## Security Checklist
- [ ] HTTPS enabled (automatic on Vercel/Netlify/Railway)
- [ ] CORS configured for production domain only
- [ ] No API keys or secrets in code
- [ ] Database uses SSL in production
- [ ] Environment variables secured

## Performance
- [ ] Frontend build optimized
- [ ] Images optimized (if any)
- [ ] Database queries efficient
- [ ] API response times acceptable

## Documentation
- [ ] Deployment URLs documented
- [ ] Environment variables documented
- [ ] Team members have access
- [ ] Monitoring set up (optional)

## Final Steps
- [ ] Test complete user flow
- [ ] Share deployment URLs
- [ ] Monitor for errors
- [ ] Set up alerts (optional)

---

## Quick Test Commands

```bash
# Test backend
curl https://your-backend.railway.app/api/health
curl https://your-backend.railway.app/api/properties

# Test frontend
# Open in browser and check console
```

---

## Rollback Plan
If something goes wrong:
1. Check deployment logs
2. Verify environment variables
3. Test database connection
4. Check CORS settings
5. Review recent code changes
6. Rollback to previous deployment if needed

