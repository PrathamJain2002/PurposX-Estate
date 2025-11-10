-- Complete database seeding script for PurposX Estate
-- Run this file to set up and seed the entire database

-- Step 1: Create tables (if not exists)
\i migrations/001_create_properties_table.sql
\i migrations/002_create_comparisons_table.sql

-- Step 2: Seed comprehensive property data
\i migrations/004_seed_comprehensive_data.sql

-- Step 3: Verify data
SELECT 'Properties seeded successfully!' as status;
SELECT COUNT(*) as total_properties FROM properties;
SELECT property_type, COUNT(*) as count FROM properties GROUP BY property_type;

