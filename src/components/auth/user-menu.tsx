"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"

import { BoxIcon, ChevronDownIcon, LogOutIcon, ShieldIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { Skeleton } from "@/components/ui/skeleton"
import { authClient } from "@/lib/auth.client"

export function UserMenu({
  name,
  image,
  roles,
  staff,
  playerId
}: {
  name: string
  image?: string | null
  roles: string[]
  staff: boolean
  playerId: string | null
}) {
  const router = useRouter()

  async function signOut() {
    await authClient.signOut()
    router.refresh()
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" />}>
        <Avatar size="sm">
          <AvatarFallback className="uppercase">
            {name.slice(0, 2)}
          </AvatarFallback>
          {image && <AvatarImage keepMounted src={image} alt="" />}
        </Avatar>
        <span className="flex items-baseline gap-1.5">
          {name}
          {roles.map((role) => (
            <Badge
              key={role}
              variant="secondary"
              className="h-4 px-1.5 text-[10px] capitalize"
            >
              {role}
            </Badge>
          ))}
        </span>
        <ChevronDownIcon />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        {playerId && (
          <>
            <DropdownMenuLinkItem
              closeOnClick
              render={<Link href={`/players/${playerId}/box`} />}
            >
              <BoxIcon />
              My box
            </DropdownMenuLinkItem>
            <DropdownMenuSeparator />
          </>
        )}
        {staff && (
          <>
            <DropdownMenuLinkItem closeOnClick render={<Link href="/staff" />}>
              <ShieldIcon />
              Staff dashboard
            </DropdownMenuLinkItem>
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuItem onClick={() => signOut()}>
          <LogOutIcon />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function UserMenuSkeleton() {
  return (
    <div aria-busy className="flex h-9 items-center gap-1.5 px-2.5">
      <Skeleton className="size-6 rounded-full" />
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-4 w-12 rounded-full" />
      <Skeleton className="size-4" />
    </div>
  )
}
