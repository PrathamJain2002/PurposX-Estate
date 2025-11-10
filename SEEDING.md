# Database Seeding Guide

This guide explains how to seed the database with comprehensive property data for the Property Comparison Module.

## Quick Start

### Option 1: Using Node.js Script (Recommended)

```bash
cd backend
npm run seed
```

This will:
1. Create all necessary tables
2. Seed 15 diverse properties with complete data
3. Display a summary of seeded properties

### Option 2: Using PostgreSQL Directly

```bash
# Connect to PostgreSQL
psql -U postgres -d purposx_estate

# Run migrations in order
\i backend/db/migrations/001_create_properties_table.sql
\i backend/db/migrations/002_create_comparisons_table.sql
\i backend/db/migrations/004_seed_comprehensive_data.sql
```

### Option 3: Using psql Command Line

```bash
# Run all migrations at once
psql -U postgres -d purposx_estate -f backend/db/migrations/001_create_properties_table.sql
psql -U postgres -d purposx_estate -f backend/db/migrations/002_create_comparisons_table.sql
psql -U postgres -d purposx_estate -f backend/db/migrations/004_seed_comprehensive_data.sql
```

## What Gets Seeded

The seed file (`004_seed_comprehensive_data.sql`) includes **15 diverse properties** covering:

### Property Types
- Villa (1)
- Condo (2)
- Apartment (4)
- House (5)
- Townhouse (1)
- Loft (1)
- Duplex (1)

### Price Ranges
- **Premium Tier** ($800K - $1.85M): 3 properties
- **Mid-Range Tier** ($400K - $800K): 5 properties
- **Affordable Tier** ($200K - $400K): 4 properties
- **Unique Properties**: 3 properties

### Complete Data Coverage

Each property includes:
- ✅ Title and address
- ✅ Price (diverse range)
- ✅ Bedrooms (1-5)
- ✅ Bathrooms (1.0-4.5)
- ✅ Area in square feet (850-4500 sqft)
- ✅ Property type
- ✅ Year built (1895-2023)
- ✅ Parking spots (0-3)
- ✅ Detailed description
- ✅ Amenities array (comprehensive list)
- ✅ Images array (placeholder URLs)
- ✅ GPS coordinates (latitude/longitude)

## Verification

After seeding, verify the data:

```sql
-- Check total count
SELECT COUNT(*) FROM properties;

-- Check by property type
SELECT property_type, COUNT(*) as count, 
       MIN(price) as min_price, 
       MAX(price) as max_price,
       AVG(price)::DECIMAL(12,2) as avg_price
FROM properties
GROUP BY property_type
ORDER BY avg_price DESC;

-- View all properties
SELECT id, title, price, bedrooms, bathrooms, area_sqft, property_type
FROM properties
ORDER BY price DESC;
```

## Reseeding

To clear and reseed the database:

```sql
-- Clear existing data
TRUNCATE TABLE properties RESTART IDENTITY CASCADE;

-- Then run the seed file again
\i backend/db/migrations/004_seed_comprehensive_data.sql
```

Or use the Node.js script which handles this automatically.

## Sample Properties Included

1. **Modern Luxury Villa** - $1,250,000 (5 bed, 4.5 bath, 4500 sqft)
2. **Beachfront Luxury Condo** - $980,000 (4 bed, 3 bath, 3200 sqft)
3. **Exclusive Penthouse Suite** - $1,850,000 (3 bed, 3.5 bath, 3800 sqft)
4. **Spacious Family Townhouse** - $675,000 (5 bed, 4 bath, 3200 sqft)
5. **Cozy Family Home** - $485,000 (4 bed, 2.5 bath, 2200 sqft)
6. **Modern Downtown Loft** - $425,000 (2 bed, 2 bath, 1800 sqft)
7. **Eco-Friendly Modern Home** - $625,000 (3 bed, 2.5 bath, 2400 sqft)
8. **Charming Starter Home** - $325,000 (3 bed, 2 bath, 1650 sqft)
9. **City Center Apartment** - $295,000 (2 bed, 1.5 bath, 1200 sqft)
10. **Garden Duplex** - $395,000 (3 bed, 2.5 bath, 1950 sqft)
11. **Luxury Studio Apartment** - $225,000 (1 bed, 1 bath, 850 sqft)
12. **Historic Victorian Home** - $750,000 (4 bed, 3 bath, 2800 sqft)
13. **Ranch-Style Home** - $425,000 (3 bed, 2 bath, 2100 sqft)
14. **Waterfront Condo** - $875,000 (3 bed, 2.5 bath, 2600 sqft)
15. **Contemporary Split-Level** - $545,000 (4 bed, 3 bath, 2700 sqft)
16. **Luxury High-Rise Apartment** - $695,000 (2 bed, 2 bath, 1800 sqft)

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check `.env` file has correct credentials
- Verify database `purposx_estate` exists

### Permission Errors
- Ensure database user has CREATE and INSERT permissions
- Check table ownership

### Duplicate Key Errors
- The seed file uses `ON CONFLICT DO NOTHING` to prevent duplicates
- If you see errors, the data may already be seeded

## Next Steps

After seeding:
1. Start the backend server: `npm run dev` (in backend folder)
2. Start the frontend: `npm start` (in frontend folder)
3. Visit http://localhost:3000 to see the properties
4. Start comparing properties!

