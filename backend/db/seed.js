const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'purposx_estate',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
});

async function runMigration(filePath) {
  const sql = fs.readFileSync(filePath, 'utf8');
  await pool.query(sql);
  console.log(`✓ Executed: ${path.basename(filePath)}`);
}

async function seedDatabase() {
  try {
    console.log('Starting database seeding...\n');

    // Run migrations in order
    const migrationsDir = path.join(__dirname, 'migrations');
    
    console.log('1. Creating tables...');
    await runMigration(path.join(migrationsDir, '001_create_properties_table.sql'));
    await runMigration(path.join(migrationsDir, '002_create_comparisons_table.sql'));
    
    console.log('\n2. Seeding property data...');
    await runMigration(path.join(migrationsDir, '004_seed_comprehensive_data.sql'));

    // Verify data
    console.log('\n3. Verifying data...');
    const result = await pool.query(`
      SELECT 
        property_type,
        COUNT(*) as count,
        MIN(price)::DECIMAL(12,2) as min_price,
        MAX(price)::DECIMAL(12,2) as max_price,
        AVG(price)::DECIMAL(12,2) as avg_price
      FROM properties
      GROUP BY property_type
      ORDER BY avg_price DESC
    `);

    console.log('\n📊 Property Summary by Type:');
    console.table(result.rows);

    const totalResult = await pool.query('SELECT COUNT(*) as total FROM properties');
    console.log(`\n✅ Database seeded successfully!`);
    console.log(`   Total properties: ${totalResult.rows[0].total}`);
    
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    await pool.end();
    process.exit(1);
  }
}

seedDatabase();

