"use client"

import { useColorTheme } from "./color-theme-provider"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Palette } from 'lucide-react'
import { useId, useState } from "react"

const PRESETS = [
  "#10b981", // emerald
  "#ef4444", // red
  "#f59e0b", // amber
  "#3b82f6", // blue
  "#8b5cf6", // violet
  "#14b8a6", // teal
  "#ec4899", // pink
  "#22c55e", // green
]

export function ColorPicker() {
  const { color, setColor, reset } = useColorTheme()
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" aria-label="Theme color">
          <span
            aria-hidden
            className="h-3 w-3 rounded-full mr-2 border"
            style={{ backgroundColor: "var(--theme-primary)" }}
          />
          <Palette className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-64">
        <div className="grid gap-3">
          <div className="text-sm font-medium">Theme color</div>
          <div className="grid grid-cols-8 gap-2">
            {PRESETS.map((c) => (
              <button
                key={c}
                className="h-6 w-6 rounded-md border"
                style={{ backgroundColor: c }}
                aria-label={`Set color ${c}`}
                onClick={() => setColor(c)}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <input
              id={id}
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="h-8 w-12 cursor-pointer border rounded"
              aria-label="Pick custom color"
            />
            <Button variant="ghost" size="sm" onClick={reset}>
              Reset
            </Button>
          </div>
          <div className="text-xs text-muted-foreground">Accent applies to brand, buttons, and highlights.</div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
