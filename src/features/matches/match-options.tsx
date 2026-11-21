"use client"

import { createContext, use } from "react"
import type { ReactNode } from "react"

import type { Team } from "@/db/schema"

import type { Staff } from "../staff/queries"

interface MatchOptions {
  teams: Team[]
  staff: Staff[]
}

const MatchOptionsContext = createContext<MatchOptions | null>(null)

interface MatchOptionsProviderProps extends MatchOptions {
  children: ReactNode
}

export function MatchOptionsProvider({
  teams,
  staff,
  children
}: MatchOptionsProviderProps) {
  return (
    <MatchOptionsContext value={{ teams, staff }}>
      {children}
    </MatchOptionsContext>
  )
}

export function useMatchOptions() {
  const options = use(MatchOptionsContext)
  if (!options) {
    throw new Error("Match forms must be rendered inside MatchOptionsProvider")
  }
  return options
}
