import type { Slide, EventItem, MediaItem, Enquiry, Location, Org } from "@/components/content-provider"

export const initialSeed = {
  slides: [
    {
      id: "s1",
      imageUrl: "/placeholder.svg?height=640&width=1280",
      title: "Silambam — Strength, Skill, Spirit",
      subtitle: "Traditional martial art training and events by Kavati Karrasamu.",
      ctaLabel: "Join a class",
      ctaHref: "/en#enquiry",
    },
  ] as Slide[],
  events: [
    {
      id: "e1",
      title: "Intro Workshop: Silambam Basics",
      date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString(),
      endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14 + 2 * 60 * 60 * 1000).toISOString(), // +2h
      location: "Community Hall, Chennai",
      city: "Chennai",
      state: "Tamil Nadu",
      country: "India",
      imageUrl: "/placeholder.svg?height=320&width=640",
      description: "A beginner-friendly session covering fundamentals, safety, and practice drills.",
      isPublished: true,
    },
  ] as EventItem[],
  media: [
    {
      id: "ig1",
      type: "instagram",
      url: "https://www.instagram.com/reel/DLM3eNJPgGA/?igsh=amxjMnB1aW54cWY5",
      title: "Instagram Reel 1",
    },
    {
      id: "ig2",
      type: "instagram",
      url: "https://www.instagram.com/reel/DH3x1KBBmkM/?igsh=MTd0YW5nZnN1cWRlOQ==",
      title: "Instagram Reel 2",
    },
    {
      id: "ig3",
      type: "instagram",
      url: "https://www.instagram.com/reel/DJV3MvNh7JC/?igsh=MXRhZjlpbDRsMXo0dQ==",
      title: "Instagram Reel 3",
    },
    {
      id: "ig4",
      type: "instagram",
      url: "https://www.instagram.com/reel/DJoraL0P85-/?igsh=MXEzNWFuNndlN2VhcA==",
      title: "Instagram Reel 4",
    },
    {
      id: "ig5",
      type: "instagram",
      url: "https://www.instagram.com/reel/DKilxrUPae3/?igsh=MTRjNGtueThnd3oyMA==",
      title: "Instagram Reel 5",
    },
    {
      id: "m1",
      type: "image",
      url: "/placeholder.svg?height=400&width=600",
      title: "Practice session",
    },
    {
      id: "m2",
      type: "video",
      url: "/placeholder.svg?height=400&width=600",
      title: "Competition highlight (replace with video URL)",
    },
  ] as MediaItem[],
  enquiries: [] as Enquiry[],
  locations: [
    { id: "l1", city: "Chennai", state: "Tamil Nadu", country: "India", active: true },
    { id: "l2", city: "Coimbatore", state: "Tamil Nadu", country: "India", active: true },
    { id: "l3", country: "Sri Lanka", active: true },
    { id: "l11", city: "San Antonio", state: "Texas", country: "USA", active: true },
    { id: "l12", city: "Dallas", state: "Texas", country: "USA", active: true },
  ] as Location[],
  org: {
    name: "Kavati Karrasamu",
    tagline: "Silambam for everyone",
    about:
      "Kavati Karrasamu is dedicated to preserving and promoting Silambam. We conduct regular classes, workshops, and events across supported cities and countries.",
    socials: {
      facebook: "https://facebook.com/",
      instagram: "https://instagram.com/",
    },
    website: "",
    contactEmail: "",
  } as Org,
  supportedLocales: ["en", "en-au", "es", "de", "fr", "hi", "kn", "ta", "te"],
}
