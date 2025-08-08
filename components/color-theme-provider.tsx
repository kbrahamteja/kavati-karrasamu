"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"

type ColorThemeContextValue = {
  color: string
  setColor: (hex: string) => void
  reset: () => void
}

const ColorThemeContext = createContext<ColorThemeContextValue | null>(null)

const STORAGE_KEY = "kk_theme_color"
const DEFAULT_COLOR = "#10b981" // emerald-500

export function ColorThemeProvider({ children }: { children: React.ReactNode }) {
  const [color, setColorState] = useState<string>(DEFAULT_COLOR)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        applyColor(saved)
        setColorState(saved)
      } else {
        applyColor(DEFAULT_COLOR)
      }
    } catch {
      applyColor(DEFAULT_COLOR)
    }
  }, [])

  function setColor(hex: string) {
    setColorState(hex)
    applyColor(hex)
    try {
      localStorage.setItem(STORAGE_KEY, hex)
    } catch {}
  }

  function reset() {
    setColor(DEFAULT_COLOR)
  }

  const value = useMemo(() => ({ color, setColor, reset }), [color])

  return <ColorThemeContext.Provider value={value}>{children}</ColorThemeContext.Provider>
}

export function useColorTheme() {
  const ctx = useContext(ColorThemeContext)
  if (!ctx) throw new Error("useColorTheme must be used within ColorThemeProvider")
  return ctx
}

// Helpers

function clamp(v: number, min = 0, max = 255) {
  return Math.min(max, Math.max(min, v))
}

function applyColor(hex: string) {
  const root = document.documentElement
  const hover = adjust(hex, -10)
  const contrast = getContrastColor(hex)
  // Create light tints for page background derived from the primary color
  const bg1 = adjust(hex, 78)  // very light
  const bg2 = adjust(hex, 62)  // light

  root.style.setProperty("--theme-primary", hex)
  root.style.setProperty("--theme-primary-hover", hover)
  root.style.setProperty("--theme-contrast", contrast)
  root.style.setProperty("--theme-bg1", bg1)
  root.style.setProperty("--theme-bg2", bg2)
}

// Darken/lighten by percent (-100 to 100)
function adjust(hex: string, percent: number) {
  const c = parseHex(hex)
  if (!c) return hex
  const amt = percent / 100
  const r = clamp(Math.round(c.r + (amt > 0 ? (255 - c.r) * amt : c.r * amt)))
  const g = clamp(Math.round(c.g + (amt > 0 ? (255 - c.g) * amt : c.g * amt)))
  const b = clamp(Math.round(c.b + (amt > 0 ? (255 - c.b) * amt : c.b * amt)))
  return toHex(r, g, b)
}

function getContrastColor(hex: string) {
  const c = parseHex(hex)
  if (!c) return "#ffffff"
  // Luminance calculation
  const [r, g, b] = [c.r, c.g, c.b].map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return L > 0.5 ? "#000000" : "#ffffff"
}

function parseHex(hex: string) {
  const h = hex.replace("#", "")
  if (h.length === 3) {
    const r = parseInt(h[0] + h[0], 16)
    const g = parseInt(h[1] + h[1], 16)
    const b = parseInt(h[2] + h[2], 16)
    return { r, g, b }
  }
  if (h.length === 6) {
    const r = parseInt(h.slice(0, 2), 16)
    const g = parseInt(h.slice(2, 4), 16)
    const b = parseInt(h.slice(4, 6), 16)
    return { r, g, b }
  }
  return null
}

function toHex(r: number, g: number, b: number) {
  return (
    "#" +
    [r, g, b]
      .map((v) => {
        const s = v.toString(16)
        return s.length === 1 ? "0" + s : s
      })
      .join("")
  )
}
