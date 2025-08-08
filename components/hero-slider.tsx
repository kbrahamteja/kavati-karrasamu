"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Slide } from "@/components/content-provider"

export function HeroSlider({
  slides,
  locale,
  intervalMs = 5000,
}: {
  slides: Slide[]
  locale: string
  intervalMs?: number
}) {
  const [index, setIndex] = useState(0)
  const timer = useRef<number | null>(null)
  const hovered = useRef(false)

  // Only valid slides; fallback to defaults if none
  const list = useMemo(() => {
    const valid = Array.isArray(slides)
      ? slides.filter((s) => s && typeof s.imageUrl === "string" && s.imageUrl.trim().length > 0)
      : []
    return valid.length > 0 ? valid : defaultSlides(locale)
  }, [slides, locale])

  // Guard index on list change
  useEffect(() => {
    if (list.length === 0) return
    setIndex((i) => (i >= list.length ? 0 : i))
  }, [list.length])

  const startTimer = useCallback(() => {
    if (timer.current) window.clearInterval(timer.current)
    timer.current = window.setInterval(() => {
      if (!hovered.current) {
        setIndex((i) => (i + 1) % list.length)
      }
    }, intervalMs)
  }, [list.length, intervalMs])

  const stopTimer = useCallback(() => {
    if (timer.current) {
      window.clearInterval(timer.current)
      timer.current = null
    }
  }, [])

  useEffect(() => {
    if (list.length === 0) return
    startTimer()
    return stopTimer
  }, [list.length, startTimer, stopTimer])

  const goTo = useCallback(
    (i: number) => {
      setIndex((i + list.length) % list.length)
      // restart timer so it doesn't immediately jump after manual nav
      startTimer()
    },
    [list.length, startTimer]
  )

  const prev = useCallback(() => goTo(index - 1), [goTo, index])
  const next = useCallback(() => goTo(index + 1), [goTo, index])

  // Keyboard support
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev()
      else if (e.key === "ArrowRight") next()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [prev, next])

  if (list.length === 0) return null
  const current = list[index]!

  return (
    <section
      className="relative"
      onMouseEnter={() => {
        hovered.current = true
      }}
      onMouseLeave={() => {
        hovered.current = false
      }}
    >
      <div className="relative h-[360px] sm:h-[480px] lg:h-[560px] overflow-hidden">
        <img
          src={current.imageUrl || "/placeholder.svg?height=640&width=1280&query=hero%20fallback"}
          alt={current.title || "Hero image"}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.25) 100%)",
          }}
        />
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            {current.title && <h1 className="text-3xl sm:text-5xl font-bold">{current.title}</h1>}
            {current.subtitle && <p className="mt-3 text-white/90 text-base sm:text-lg">{current.subtitle}</p>}
            {current.ctaLabel && current.ctaHref && (
              <Link href={current.ctaHref}>
                <Button
                  size="lg"
                  className="mt-6 transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: "var(--theme-primary)",
                    color: "var(--theme-contrast)",
                    borderColor: "var(--theme-primary)",
                  }}
                >
                  {current.ctaLabel}
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Left/Right arrows */}
        <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2 sm:px-4">
          <Button
            type="button"
            variant="secondary"
            size="icon"
            aria-label="Previous slide"
            onClick={prev}
            className="pointer-events-auto rounded-full bg-white/80 hover:bg-white shadow"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="icon"
            aria-label="Next slide"
            onClick={next}
            className="pointer-events-auto rounded-full bg-white/80 hover:bg-white shadow"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute inset-x-0 bottom-3 sm:bottom-4 flex items-center justify-center gap-2">
        {list.map((_, i) => {
          const active = i === index
          return (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="h-2.5 w-2.5 rounded-full border transition-all"
              style={{
                backgroundColor: active ? "var(--theme-primary)" : "rgba(255,255,255,0.8)",
                borderColor: active ? "var(--theme-primary)" : "rgba(0,0,0,0.1)",
                transform: active ? "scale(1.1)" : "scale(1)",
              }}
            />
          )
        })}
      </div>
    </section>
  )
}

function defaultSlides(locale: string): Slide[] {
  return [
    {
      id: "d1",
      imageUrl: "/placeholder.svg?height=640&width=1280",
      title:
        locale === "ta"
          ? "சிலம்பம் - பாரம்பரிய தற்காப்புக்கலை"
          : locale === "te"
          ? "సిలంబం — సాంప్రదాయ యుద్ధకళ"
          : "Silambam — Traditional Martial Art",
      subtitle:
        locale === "ta"
          ? "காவட்டி கர்ரசமு வழியாக சிலம்பத்தை கற்போம் மற்றும் பரப்போம்."
          : locale === "te"
          ? "కావటి కర్రసాము ద్వారా సిలంబంను ప్రచారం చేసి బోధిస్తాము."
          : "Promoting and teaching Silambam through Kavati Karrasamu.",
      ctaLabel: locale === "ta" ? "இப்போது தொடர்பு கொள்ளுங்கள்" : locale === "te" ? "ఇప్పుడే సంప్రదించండి" : "Contact Now",
      ctaHref: `/${locale}#enquiry`,
    },
    {
      id: "d2",
      imageUrl: "/placeholder.svg?height=640&width=1280",
      title:
        locale === "ta" ? "போட்டிகள் மற்றும் நிகழ்வுகள்" : locale === "te" ? "పోటీలు మరియు ఈవెంట్లు" : "Competitions and Events",
      subtitle:
        locale === "ta"
          ? "எங்கள் அடுத்த நிகழ்வில் கலந்து கொள்ளுங்கள்."
          : locale === "te"
          ? "మా రాబోయే ఈవెంట్స్ మరియు వర్క్‌షాప్స్‌లో చేరండి."
          : "Join our upcoming events and workshops.",
      ctaLabel: locale === "ta" ? "நிகழ்வுகளைப் பாருங்கள்" : locale === "te" ? "ఈవెంట్స్ చూడండి" : "View Events",
      ctaHref: `/${locale}/events`,
    },
  ]
}
