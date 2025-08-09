export function hasDbUrl() {
  const url =
    process.env.NEON_NEON_DATABASE_URL ||
    process.env.NEON_POSTGRES_URL ||
    process.env.NEON_POSTGRES_PRISMA_URL ||
    process.env.NEON_POSTGRES_URL_NON_POOLING ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.POSTGRES_URL_NON_POOLING
  return typeof url === "string" && /postgres(ql)?:\/\//i.test(url)
}

import { neon } from "@neondatabase/serverless"

export function getSql() {
  const url =
    process.env.NEON_DATABASE_URL ||
    process.env.NEON_POSTGRES_URL ||
    process.env.NEON_POSTGRES_PRISMA_URL ||
    process.env.NEON_POSTGRES_URL_NON_POOLING ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.POSTGRES_URL_NON_POOLING

  if (!url) {
    throw new Error("Database URL missing")
  }
  return neon(url)
}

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
}
