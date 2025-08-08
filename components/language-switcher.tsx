"use client"

import { usePathname, useRouter } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const LANGS = [
  { code: "en", label: "English" },
  { code: "ta", label: "Tamil" },
  { code: "te", label: "Telugu" },
]

export function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
  const pathname = usePathname() || "/en"
  const router = useRouter()

  function navigateToLocale(code: string) {
    const target = pathname.replace(/^\/(en|ta|te)/, `/${code}`)
    router.push(target)
  }

  return (
    <div className="min-w-[140px]">
      <Select value={currentLocale} onValueChange={navigateToLocale}>
        <SelectTrigger aria-label="Language">
          <SelectValue placeholder="Language" />
        </SelectTrigger>
        <SelectContent>
          {LANGS.map((l) => (
            <SelectItem key={l.code} value={l.code}>
              {l.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
