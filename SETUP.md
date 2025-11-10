# Setup Guide - PurposX Estate Property Comparison Module

## Quick Start

### 1. Install Dependencies

```bash
# Install all dependencies (root, backend, and frontend)
npm run install-all

# Or install manually:
npm install
cd backend && npm install
cd ../frontend && npm install
```

### 2. Database Setup

#### Create PostgreSQL Database

```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE purposx_estate;

-- Exit psql
\q
```

#### Run Migrations

```bash
# Option 1: Using psql command line
psql -U postgres -d purposx_estate -f backend/db/migrations/001_create_properties_table.sql
psql -U postgres -d purposx_estate -f backend/db/migrations/002_create_comparisons_table.sql
psql -U postgres -d purposx_estate -f backend/db/migrations/003_insert_sample_properties.sql

# Option 2: Using pgAdmin or any PostgreSQL client
# Open and execute each migration file in order
```

### 3. Configure Environment Variables

```bash
cd backend
cp env.example .env
```

Edit `backend/.env` with your database credentials:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=purposx_estate
DB_USER=postgres
DB_PASSWORD=your_actual_password
NODE_ENV=development
```

### 4. Start the Application

#### Development Mode (Both Frontend & Backend)

```bash
# From root directory
npm run dev
```

#### Or Run Separately

**Terminal 1 - Backend:**
```bash
npm run server
# or
cd backend && npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run client
# or
cd frontend && npm start
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## Troubleshooting

### Database Connection Issues

1. **Check PostgreSQL is running:**
   ```bash
   # Windows
   services.msc (look for PostgreSQL service)
   
   # Linux/Mac
   sudo systemctl status postgresql
   ```

2. **Verify database exists:**
   ```sql
   psql -U postgres -l
   ```

3. **Test connection:**
   ```bash
   psql -U postgres -d purposx_estate
   ```

### Port Already in Use

If port 3000 or 5000 is already in use:

1. **Change frontend port:**
   - Create `.env` in `frontend/` directory
   - Add: `PORT=3001`

2. **Change backend port:**
   - Update `PORT` in `backend/.env`

### Missing Dependencies

If you encounter module not found errors:

```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
rm -rf backend/node_modules backend/package-lock.json
rm -rf frontend/node_modules frontend/package-lock.json

# Reinstall
npm run install-all
```

## Sample Data

The migration file `003_insert_sample_properties.sql` includes 5 sample properties:
- Modern Luxury Villa
- Cozy Family Home
- Downtown Apartment
- Spacious Townhouse
- Beachfront Condo

You can modify or add more properties by editing the SQL file or using the API.

## API Testing

Test the API endpoints using curl or Postman:

```bash
# Get all properties
curl http://localhost:5000/api/properties

# Get property by ID
curl http://localhost:5000/api/properties/1

# Compare properties
curl -X POST http://localhost:5000/api/properties/compare \
  -H "Content-Type: application/json" \
  -d '{"propertyIds": [1, 2, 3]}'

# Save comparison
curl -X POST http://localhost:5000/api/comparisons/save \
  -H "Content-Type: application/json" \
  -d '{"name": "My Comparison", "propertyIds": [1, 2, 3]}'
```

## Next Steps

1. Customize the property fields in the database schema
2. Add authentication if needed
3. Deploy to production
4. Add more features (export PDF, email sharing, etc.)

