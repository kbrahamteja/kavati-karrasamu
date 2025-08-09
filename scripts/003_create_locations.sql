-- Create the locations table if it does not exist
CREATE TABLE IF NOT EXISTS locations (
  id TEXT PRIMARY KEY,
  city TEXT,
  state TEXT,
  country TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_locations_active ON locations(active);
