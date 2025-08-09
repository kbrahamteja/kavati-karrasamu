import { neon, neonConfig } from "@neondatabase/serverless"

// Quieter console in browsers and better caching in dev
neonConfig.disableWarningInBrowsers = true
neonConfig.fetchConnectionCache = true
neonConfig.poolQueryViaFetch = true

function getDbUrl(): string | undefined {
  return (
    process.env.NEON_NEON_DATABASE_URL ||
    process.env.NEON_POSTGRES_URL ||
    process.env.NEON_POSTGRES_PRISMA_URL ||
    process.env.NEON_POSTGRES_URL_NON_POOLING ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.POSTGRES_URL_NON_POOLING
  )
}

export function hasDbUrl() {
  const url = getDbUrl()
  return typeof url === "string" && /postgres(ql)?:\/\//i.test(url)
}

export function getSql() {
  const url = getDbUrl()
  if (!url) throw new Error("Database URL missing. Set NEON_DATABASE_URL in your project settings.")
  return neon(url)
}

// Ensure tables

export async function ensureEnquiries(sql: ReturnType<typeof getSql>) {
  await sql /* sql */`
    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      handled BOOLEAN NOT NULL DEFAULT FALSE
    )
  `
}

export async function ensureEvents(sql: ReturnType<typeof getSql>) {
  await sql /* sql */`
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      date TIMESTAMPTZ NOT NULL,
      end_date TIMESTAMPTZ,
      location TEXT,
      city TEXT,
      state TEXT,
      country TEXT,
      image_url TEXT,
      description TEXT,
      is_published BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
  // Ensure column exists for older tables
  await sql /* sql */`ALTER TABLE events ADD COLUMN IF NOT EXISTS end_date TIMESTAMPTZ`
  await sql /* sql */`CREATE INDEX IF NOT EXISTS idx_events_date ON events(date)`
}

export async function ensureLocations(sql: ReturnType<typeof getSql>) {
  await sql /* sql */`
    CREATE TABLE IF NOT EXISTS locations (
      id TEXT PRIMARY KEY,
      city TEXT,
      state TEXT,
      country TEXT NOT NULL,
      active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
  await sql /* sql */`CREATE INDEX IF NOT EXISTS idx_locations_active ON locations(active)`
}
