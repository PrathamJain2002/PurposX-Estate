-- Create saved_comparisons table
CREATE TABLE IF NOT EXISTS saved_comparisons (
  id SERIAL PRIMARY KEY,
  share_id VARCHAR(36) UNIQUE NOT NULL,
  name VARCHAR(255),
  property_ids INTEGER[] NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for share_id for quick lookups
CREATE INDEX IF NOT EXISTS idx_comparisons_share_id ON saved_comparisons(share_id);

