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
  location?: string
  city?: string
  state?: string
  country?: string
  imageUrl?: string
  description?: string
  isPublished: boolean
}
export type MediaItem = { id: string; type: "image" | "video" | "instagram"; url: string; title?: string }
export type Enquiry = {
  id: string
  name: string
  email: string
  phone?: string
  message: string
  createdAt: string
  handled: boolean
}
export type Location = { id: string; city?: string; state?: string; country: string; active: boolean }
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
  | { type: "ADD_MEDIA"; payload: Omit<MediaItem, "id"> }
  | { type: "REMOVE_MEDIA"; id: string }
  | { type: "ADD_ENQUIRY"; payload: Omit<Enquiry, "id" | "createdAt" | "handled"> }
  | { type: "MARK_ENQUIRY_HANDLED"; id: string }
  | { type: "REMOVE_ENQUIRY"; id: string }
  | { type: "ADD_LOCATION"; payload: Omit<Location, "id"> }
  | { type: "UPDATE_LOCATION"; id: string; payload: Partial<Location> }
  | { type: "REMOVE_LOCATION"; id: string }
  | { type: "SET_ENQUIRIES"; payload: Enquiry[] }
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
    case "ADD_LOCATION":
      return { ...state, locations: [{ id: nanoid(), ...action.payload }, ...state.locations] }
    case "UPDATE_LOCATION":
      return { ...state, locations: state.locations.map((l) => (l.id === action.id ? { ...l, ...action.payload } : l)) }
    case "REMOVE_LOCATION":
      return { ...state, locations: state.locations.filter((l) => l.id !== action.id) }
    case "SET_ENQUIRIES":
      return { ...state, enquiries: action.payload }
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
  addEvent: (payload: Omit<EventItem, "id">) => void
  updateEvent: (id: string, payload: Partial<EventItem>) => void
  removeEvent: (id: string) => void
  addMedia: (payload: Omit<MediaItem, "id">) => void
  removeMedia: (id: string) => void
  addEnquiry: (payload: Omit<Enquiry, "id" | "createdAt" | "handled">) => Promise<void>
  markEnquiryHandled: (id: string) => Promise<void>
  removeEnquiry: (id: string) => Promise<void>
  addLocation: (payload: Omit<Location, "id">) => void
  updateLocation: (id: string, payload: Partial<Location>) => void
  removeLocation: (id: string) => void
  reloadEnquiries: () => Promise<void>
  updateOrg: (payload: Partial<Org>) => void
} | null>(null)

const STORAGE_KEY = "kk_content_v1"

// Merge helper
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

  useEffect(() => {
    void reloadEnquiries()
  }, [])

  const api = useMemo(() => {
    return {
      state,
      addSlide: (payload: Omit<Slide, "id">) => dispatch({ type: "ADD_SLIDE", payload }),
      updateSlide: (id: string, payload: Partial<Slide>) => dispatch({ type: "UPDATE_SLIDE", id, payload }),
      removeSlide: (id: string) => dispatch({ type: "REMOVE_SLIDE", id }),
      addEvent: (payload: Omit<EventItem, "id">) => dispatch({ type: "ADD_EVENT", payload }),
      updateEvent: (id: string, payload: Partial<EventItem>) => dispatch({ type: "UPDATE_EVENT", id, payload }),
      removeEvent: (id: string) => dispatch({ type: "REMOVE_EVENT", id }),
      addMedia: (payload: Omit<MediaItem, "id">) => dispatch({ type: "ADD_MEDIA", payload }),
      removeMedia: (id: string) => dispatch({ type: "REMOVE_MEDIA", id }),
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
      addLocation: (payload: Omit<Location, "id">) => dispatch({ type: "ADD_LOCATION", payload }),
      updateLocation: (id: string, payload: Partial<Location>) => dispatch({ type: "UPDATE_LOCATION", id, payload }),
      removeLocation: (id: string) => dispatch({ type: "REMOVE_LOCATION", id }),
      reloadEnquiries,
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
