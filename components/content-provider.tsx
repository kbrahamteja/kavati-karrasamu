"use client"

import type React from "react"

import { createContext, useContext, useEffect, useMemo, useReducer } from "react"
import { initialSeed } from "@/lib/sample-data"
import { nanoid } from "nanoid"

export type Slide = {
  id: string
  imageUrl: string
  title?: string
  subtitle?: string
  ctaLabel?: string
  ctaHref?: string
}
export type EventItem = {
  id: string
  title: string
  date: string
  location?: string | null
  city?: string | null
  state?: string | null
  country?: string | null
  imageUrl?: string | null
  description?: string | null
  isPublished: boolean
}
export type MediaItem = { id: string; type: "image" | "video" | "instagram"; url: string; title?: string }
export type Enquiry = {
  id: string
  name: string
  email: string
  phone?: string | null
  message: string
  createdAt: string
  handled: boolean
}
export type Location = { id: string; city?: string | null; state?: string | null; country: string; active: boolean }
export type Org = {
  name: string
  tagline: string
  about: string
  socials?: Record<string, string>
  website?: string
  contactEmail?: string
}

type State = {
  slides: Slide[]
  events: EventItem[]
  media: MediaItem[]
  enquiries: Enquiry[]
  locations: Location[]
  org: Org
  supportedLocales: string[]
}

type Action =
  | { type: "ADD_SLIDE"; payload: Omit<Slide, "id"> }
  | { type: "UPDATE_SLIDE"; id: string; payload: Partial<Slide> }
  | { type: "REMOVE_SLIDE"; id: string }
  | { type: "ADD_EVENT"; payload: Omit<EventItem, "id"> }
  | { type: "UPDATE_EVENT"; id: string; payload: Partial<EventItem> }
  | { type: "REMOVE_EVENT"; id: string }
  | { type: "SET_EVENTS"; payload: EventItem[] }
  | { type: "ADD_MEDIA"; payload: Omit<MediaItem, "id"> }
  | { type: "REMOVE_MEDIA"; id: string }
  | { type: "ADD_ENQUIRY"; payload: Omit<Enquiry, "id" | "createdAt" | "handled"> }
  | { type: "MARK_ENQUIRY_HANDLED"; id: string }
  | { type: "REMOVE_ENQUIRY"; id: string }
  | { type: "SET_ENQUIRIES"; payload: Enquiry[] }
  | { type: "ADD_LOCATION"; payload: Omit<Location, "id"> }
  | { type: "UPDATE_LOCATION"; id: string; payload: Partial<Location> }
  | { type: "REMOVE_LOCATION"; id: string }
  | { type: "SET_LOCATIONS"; payload: Location[] }
  | { type: "UPDATE_ORG"; payload: Partial<Org> }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_SLIDE":
      return { ...state, slides: [{ id: nanoid(), ...action.payload }, ...state.slides] }
    case "UPDATE_SLIDE":
      return { ...state, slides: state.slides.map((s) => (s.id === action.id ? { ...s, ...action.payload } : s)) }
    case "REMOVE_SLIDE":
      return { ...state, slides: state.slides.filter((s) => s.id !== action.id) }

    case "ADD_EVENT":
      return { ...state, events: [{ id: nanoid(), ...action.payload }, ...state.events] }
    case "UPDATE_EVENT":
      return { ...state, events: state.events.map((e) => (e.id === action.id ? { ...e, ...action.payload } : e)) }
    case "REMOVE_EVENT":
      return { ...state, events: state.events.filter((e) => e.id !== action.id) }
    case "SET_EVENTS":
      return { ...state, events: action.payload }

    case "ADD_MEDIA":
      return { ...state, media: [{ id: nanoid(), ...action.payload }, ...state.media] }
    case "REMOVE_MEDIA":
      return { ...state, media: state.media.filter((m) => m.id !== action.id) }

    case "ADD_ENQUIRY":
      return {
        ...state,
        enquiries: [
          { id: nanoid(), createdAt: new Date().toISOString(), handled: false, ...action.payload },
          ...state.enquiries,
        ],
      }
    case "MARK_ENQUIRY_HANDLED":
      return { ...state, enquiries: state.enquiries.map((q) => (q.id === action.id ? { ...q, handled: true } : q)) }
    case "REMOVE_ENQUIRY":
      return { ...state, enquiries: state.enquiries.filter((q) => q.id !== action.id) }
    case "SET_ENQUIRIES":
      return { ...state, enquiries: action.payload }

    case "ADD_LOCATION":
      return { ...state, locations: [{ id: nanoid(), ...action.payload }, ...state.locations] }
    case "UPDATE_LOCATION":
      return { ...state, locations: state.locations.map((l) => (l.id === action.id ? { ...l, ...action.payload } : l)) }
    case "REMOVE_LOCATION":
      return { ...state, locations: state.locations.filter((l) => l.id !== action.id) }
    case "SET_LOCATIONS":
      return { ...state, locations: action.payload }

    case "UPDATE_ORG":
      return { ...state, org: { ...state.org, ...action.payload } }
    default:
      return state
  }
}

const ContentContext = createContext<{
  state: State
  addSlide: (payload: Omit<Slide, "id">) => void
  updateSlide: (id: string, payload: Partial<Slide>) => void
  removeSlide: (id: string) => void

  addEvent: (payload: Omit<EventItem, "id">) => Promise<void>
  updateEvent: (id: string, payload: Partial<EventItem>) => Promise<void>
  removeEvent: (id: string) => Promise<void>
  reloadEvents: () => Promise<void>

  addMedia: (payload: Omit<MediaItem, "id">) => void
  removeMedia: (id: string) => void

  addEnquiry: (payload: Omit<Enquiry, "id" | "createdAt" | "handled">) => Promise<void>
  markEnquiryHandled: (id: string) => Promise<void>
  removeEnquiry: (id: string) => Promise<void>
  reloadEnquiries: () => Promise<void>

  addLocation: (payload: Omit<Location, "id">) => Promise<void>
  updateLocation: (id: string, payload: Partial<Location>) => Promise<void>
  removeLocation: (id: string) => Promise<void>
  reloadLocations: () => Promise<void>

  updateOrg: (payload: Partial<Org>) => void
} | null>(null)

const STORAGE_KEY = "kk_content_v1"

function mergeSeed(seed: State, persisted: Partial<State> | null): State {
  if (!persisted || typeof persisted !== "object") return seed
  return {
    ...seed,
    slides: Array.isArray(persisted.slides) ? (persisted.slides as Slide[]) : seed.slides,
    events: Array.isArray(persisted.events) ? (persisted.events as EventItem[]) : seed.events,
    media: Array.isArray(persisted.media) ? (persisted.media as MediaItem[]) : seed.media,
    enquiries: Array.isArray(persisted.enquiries) ? (persisted.enquiries as Enquiry[]) : seed.enquiries,
    locations: Array.isArray(persisted.locations) ? (persisted.locations as Location[]) : seed.locations,
    org: persisted.org ? { ...seed.org, ...persisted.org } : seed.org,
    supportedLocales: Array.isArray(persisted.supportedLocales) ? persisted.supportedLocales : seed.supportedLocales,
  }
}

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialSeed, (seed) => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null
      const parsed = raw ? (JSON.parse(raw) as Partial<State>) : null
      return mergeSeed(seed as State, parsed)
    } catch {
      return seed as State
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {}
  }, [state])

  const reloadEnquiries = async () => {
    try {
      const res = await fetch("/api/enquiries", { cache: "no-store" })
      if (!res.ok) return
      const data = (await res.json()) as { enquiries: Enquiry[] }
      dispatch({ type: "SET_ENQUIRIES", payload: data.enquiries })
    } catch {}
  }

  const reloadEvents = async () => {
    try {
      const res = await fetch("/api/events", { cache: "no-store" })
      if (!res.ok) return
      const data = (await res.json()) as { events: EventItem[] }
      dispatch({ type: "SET_EVENTS", payload: data.events })
    } catch {}
  }

  const reloadLocations = async () => {
    try {
      const res = await fetch("/api/locations", { cache: "no-store" })
      if (!res.ok) return
      const data = (await res.json()) as { locations: Location[] }
      dispatch({ type: "SET_LOCATIONS", payload: data.locations })
    } catch {}
  }

  useEffect(() => {
    void reloadEnquiries()
    void reloadEvents()
    void reloadLocations()
  }, [])

  const api = useMemo(() => {
    return {
      state,
      // Slides remain local for now
      addSlide: (payload: Omit<Slide, "id">) => dispatch({ type: "ADD_SLIDE", payload }),
      updateSlide: (id: string, payload: Partial<Slide>) => dispatch({ type: "UPDATE_SLIDE", id, payload }),
      removeSlide: (id: string) => dispatch({ type: "REMOVE_SLIDE", id }),

      // Events with DB persistence
      addEvent: async (payload) => {
        try {
          const res = await fetch("/api/events", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
          if (!res.ok) throw new Error()
          const created = (await res.json()) as EventItem
          // Refresh from server to keep canonical ids
          await reloadEvents()
        } catch {
          // Fallback optimistic
          dispatch({ type: "ADD_EVENT", payload })
        }
      },
      updateEvent: async (id, payload) => {
        // Optimistic update
        dispatch({ type: "UPDATE_EVENT", id, payload })
        try {
          const res = await fetch(`/api/events/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
          if (!res.ok) throw new Error()
          // Optionally re-sync
          await reloadEvents()
        } catch {
          // keep optimistic changes
        }
      },
      removeEvent: async (id) => {
        // Optimistic remove
        const prev = state.events
        dispatch({ type: "REMOVE_EVENT", id })
        try {
          const res = await fetch(`/api/events/${id}`, { method: "DELETE" })
          if (!res.ok) throw new Error()
        } catch {
          // revert on failure
          dispatch({ type: "SET_EVENTS", payload: prev })
        }
      },
      reloadEvents,

      // Media stays local
      addMedia: (payload: Omit<MediaItem, "id">) => dispatch({ type: "ADD_MEDIA", payload }),
      removeMedia: (id: string) => dispatch({ type: "REMOVE_MEDIA", id }),

      // Enquiries already persisted
      addEnquiry: async (payload) => {
        try {
          const res = await fetch("/api/enquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
          if (!res.ok) throw new Error()
          const created = (await res.json()) as Enquiry
          dispatch({
            type: "SET_ENQUIRIES",
            payload: [created, ...state.enquiries.filter((e) => e.id !== created.id)],
          })
        } catch {
          dispatch({ type: "ADD_ENQUIRY", payload })
        }
      },
      markEnquiryHandled: async (id) => {
        try {
          const res = await fetch(`/api/enquiries/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ handled: true }),
          })
          if (!res.ok) throw new Error()
          dispatch({ type: "MARK_ENQUIRY_HANDLED", id })
        } catch {
          dispatch({ type: "MARK_ENQUIRY_HANDLED", id })
        }
      },
      removeEnquiry: async (id) => {
        try {
          await fetch(`/api/enquiries/${id}`, { method: "DELETE" })
        } catch {}
        dispatch({ type: "REMOVE_ENQUIRY", id })
      },
      reloadEnquiries,

      // Locations with DB persistence
      addLocation: async (payload) => {
        try {
          const res = await fetch("/api/locations", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
          if (!res.ok) throw new Error()
          await reloadLocations()
        } catch {
          dispatch({ type: "ADD_LOCATION", payload })
        }
      },
      updateLocation: async (id, payload) => {
        // Optimistic
        dispatch({ type: "UPDATE_LOCATION", id, payload })
        try {
          const res = await fetch(`/api/locations/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
          if (!res.ok) throw new Error()
          await reloadLocations()
        } catch {
          // keep optimistic
        }
      },
      removeLocation: async (id) => {
        const prev = state.locations
        dispatch({ type: "REMOVE_LOCATION", id })
        try {
          const res = await fetch(`/api/locations/${id}`, { method: "DELETE" })
          if (!res.ok) throw new Error()
        } catch {
          dispatch({ type: "SET_LOCATIONS", payload: prev })
        }
      },
      reloadLocations,

      updateOrg: (payload) => dispatch({ type: "UPDATE_ORG", payload }),
    }
  }, [state])

  return <ContentContext.Provider value={api}>{children}</ContentContext.Provider>
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error("useContent must be used within ContentProvider")
  return ctx
}
