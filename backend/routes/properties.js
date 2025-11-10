const express = require('express');
const router = express.Router();
const pool = require('../db/connection');

// Get all properties
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM properties ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching properties:', error);
    res.status(500).json({ error: 'Failed to fetch properties' });
  }
});

// Get property by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM properties WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Property not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching property:', error);
    res.status(500).json({ error: 'Failed to fetch property' });
  }
});

// Get multiple properties by IDs (for comparison)
router.post('/compare', async (req, res) => {
  try {
    const { propertyIds } = req.body;
    
    if (!propertyIds || !Array.isArray(propertyIds) || propertyIds.length === 0) {
      return res.status(400).json({ error: 'Property IDs array is required' });
    }
    
    const placeholders = propertyIds.map((_, index) => `$${index + 1}`).join(',');
    const query = `SELECT * FROM properties WHERE id IN (${placeholders}) ORDER BY id`;
    
    const result = await pool.query(query, propertyIds);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching properties for comparison:', error);
    res.status(500).json({ error: 'Failed to fetch properties for comparison' });
  }
});

module.exports = router;

