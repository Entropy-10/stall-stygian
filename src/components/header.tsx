import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"

import { UserButton } from "./auth/user-button"
import { UserMenuSkeleton } from "./auth/user-menu"

export function Header() {
  return (
    <div className="flex justify-center border-b">
      <header className="flex max-w-300 grow justify-between p-3">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/stall-nexus-logo.webp"
            alt="Stall Stygian"
            width={32}
            height={32}
          />
          <h1 className="font-bold">Stall Stygian</h1>
        </Link>

        <div className="flex items-center gap-4">
          <Suspense fallback={<UserMenuSkeleton />}>
            <UserButton />
          </Suspense>
        </div>
      </header>
    </div>
  )
}
