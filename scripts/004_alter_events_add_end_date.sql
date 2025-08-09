BEGIN;

-- Ensure the table exists (safe if it already does).
CREATE TABLE IF NOT EXISTS events (
  id           text PRIMARY KEY,
  title        text NOT NULL,
  date         timestamptz NOT NULL,
  end_date     timestamptz,
  location     text,
  city         text,
  state        text,
  country      text,
  image_url    text,
  description  text,
  is_published boolean NOT NULL DEFAULT true
);

-- Add the new column if it's missing.
ALTER TABLE events
  ADD COLUMN IF NOT EXISTS end_date timestamptz;

-- Helpful index for ordering/filtering by date.
CREATE INDEX IF NOT EXISTS events_date_idx ON events (date);

COMMIT;
