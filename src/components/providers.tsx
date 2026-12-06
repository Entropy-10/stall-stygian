"use client"

import type { ReactNode } from "react"

import { RealtimeProvider } from "@upstash/realtime/client"

export function Providers({ children }: { children: ReactNode }) {
  return <RealtimeProvider>{children}</RealtimeProvider>
}
