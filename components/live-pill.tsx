"use client"

import { cn } from "@/lib/utils"

export function LivePill({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-green-600/40 bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-700 dark:border-green-500/40 dark:bg-green-950/40 dark:text-green-300",
        className,
      )}
      aria-label="Live"
      title="Live"
    >
      <span className="relative inline-flex">
        <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-green-500/60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600" />
      </span>
      <span>LIVE</span>
    </span>
  )
}
