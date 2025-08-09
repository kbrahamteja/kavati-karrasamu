-- Create the events table if it does not exist
CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  date TIMESTAMPTZ NOT NULL,
  location TEXT,
  city TEXT,
  state TEXT,
  country TEXT,
  image_url TEXT,
  description TEXT,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Helpful index for ordering by date
CREATE INDEX IF NOT EXISTS idx_events_date ON events(date);
