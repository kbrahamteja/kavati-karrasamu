"use client"

import { usePathname, useRouter } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select"
import type { LocaleKey } from "@/lib/i18n"

type Lang = {
  code: LocaleKey | string
  name: string
  flag: string
  initial: string
}

// Languages with flags, codes, and initial letters
const LANGS: Lang[] = [
  { code: "en", name: "English", flag: "🇬🇧", initial: "E" },
  { code: "en-au", name: "English (Australia)", flag: "🇦🇺", initial: "E" },
  { code: "es", name: "Español", flag: "🇪🇸", initial: "E" },
  { code: "de", name: "Deutsch", flag: "🇩🇪", initial: "D" },
  { code: "fr", name: "Français", flag: "🇫🇷", initial: "F" },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳", initial: "H" },
  { code: "kn", name: "ಕನ್ನಡ", flag: "🇮🇳", initial: "K" },
  { code: "ta", name: "தமிழ்", flag: "🇮🇳", initial: "T" },
  { code: "te", name: "తెలుగు", flag: "🇮🇳", initial: "T" },
]

export function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
  const pathname = usePathname() || "/en"
  const router = useRouter()

  function navigateToLocale(code: string) {
    const parts = pathname.split("/")
    if (parts.length > 1) parts[1] = code
    else parts.push(code)
    const target = parts.join("/").replace(/\/{2,}/g, "/")
    router.push(target)
  }

  const selected =
    LANGS.find((l) => l.code === currentLocale) ||
    ({
      code: currentLocale,
      name: currentLocale,
      flag: "🏳️",
      initial: (currentLocale[0] || "?").toUpperCase(),
    } as Lang)

  return (
    <div className="min-w-[110px] md:min-w-[210px]">
      <Select value={currentLocale} onValueChange={navigateToLocale}>
        <SelectTrigger aria-label="Language">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden>{selected.flag}</span>
            <span className="font-mono text-xs">{selected.code}</span>
            <span className="hidden md:inline text-muted-foreground text-xs">({selected.initial})</span>
            <span className="hidden md:inline ml-1">{selected.name}</span>
          </span>
        </SelectTrigger>
        <SelectContent>
          {LANGS.map((l) => (
            <SelectItem key={l.code} value={l.code}>
              <span className="inline-flex items-center gap-2">
                <span aria-hidden>{l.flag}</span>
                <span className="font-mono text-xs">{l.code}</span>
                <span className="hidden md:inline text-muted-foreground text-xs">({l.initial})</span>
                <span className="hidden md:inline ml-1">{l.name}</span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
