"use client"

import Link from "next/link"
import { useSelectedLayoutSegment } from "next/navigation"
import type { Route } from "next"

import { cn } from "cn"

const tabs: { segment: string | null; href: Route; label: string }[] = [
  { segment: null, href: "/staff", label: "Overview" },
  { segment: "costs", href: "/staff/costs", label: "Costs" }
]

export function StaffTabs() {
  const activeSegment = useSelectedLayoutSegment()

  return (
    <nav aria-label="Staff pages" className="flex gap-6 border-b">
      {tabs.map(({ segment, href, label }) => {
        const active = segment === activeSegment

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "-mb-px border-b-2 border-transparent px-0.5 pb-3 text-sm font-medium transition-colors",
              active
                ? "border-foreground text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
