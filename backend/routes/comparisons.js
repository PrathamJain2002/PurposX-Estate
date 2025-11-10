const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const pool = require('../db/connection');

// Save a comparison
router.post('/save', async (req, res) => {
  try {
    const { name, propertyIds } = req.body;
    
    if (!propertyIds || !Array.isArray(propertyIds) || propertyIds.length === 0) {
      return res.status(400).json({ error: 'Property IDs array is required' });
    }
    
    const shareId = uuidv4();
    const result = await pool.query(
      'INSERT INTO saved_comparisons (share_id, name, property_ids) VALUES ($1, $2, $3) RETURNING *',
      [shareId, name || null, propertyIds]
    );
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error saving comparison:', error);
    res.status(500).json({ error: 'Failed to save comparison' });
  }
});

// Get saved comparison by share ID
router.get('/share/:shareId', async (req, res) => {
  try {
    const { shareId } = req.params;
    const result = await pool.query(
      'SELECT * FROM saved_comparisons WHERE share_id = $1',
      [shareId]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Comparison not found' });
    }
    
    const comparison = result.rows[0];
    
    // Fetch the actual property data
    const propertyIds = comparison.property_ids;
    const placeholders = propertyIds.map((_, index) => `$${index + 1}`).join(',');
    const propertiesQuery = `SELECT * FROM properties WHERE id IN (${placeholders}) ORDER BY id`;
    const propertiesResult = await pool.query(propertiesQuery, propertyIds);
    
    res.json({
      ...comparison,
      properties: propertiesResult.rows
    });
  } catch (error) {
    console.error('Error fetching shared comparison:', error);
    res.status(500).json({ error: 'Failed to fetch shared comparison' });
  }
});

// Get all saved comparisons
router.get('/saved', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM saved_comparisons ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching saved comparisons:', error);
    res.status(500).json({ error: 'Failed to fetch saved comparisons' });
  }
});

// Delete a saved comparison
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'DELETE FROM saved_comparisons WHERE id = $1 RETURNING *',
      [id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Comparison not found' });
    }
    
    res.json({ message: 'Comparison deleted successfully' });
  } catch (error) {
    console.error('Error deleting comparison:', error);
    res.status(500).json({ error: 'Failed to delete comparison' });
  }
});

module.exports = router;

