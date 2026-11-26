import Image from "next/image"

import { cn } from "cn"

import type { Element } from "@/db/schema"

export const elementBackgrounds: Record<Element, string> = {
  pyro: "bg-orange-500/15",
  hydro: "bg-sky-500/15",
  cryo: "bg-cyan-400/15",
  electro: "bg-purple-500/15",
  geo: "bg-amber-500/15",
  anemo: "bg-teal-500/15",
  dendro: "bg-lime-500/15",
  none: "bg-muted"
}

export function CharacterAvatar({
  slug,
  element,
  className
}: {
  slug: string
  element: Element
  className?: string
}) {
  return (
    <Image
      src={`/characters/${slug}.webp`}
      alt={slug}
      width={48}
      height={48}
      className={cn(
        "h-12 w-12 rounded-md object-cover",
        elementBackgrounds[element],
        className
      )}
    />
  )
}
