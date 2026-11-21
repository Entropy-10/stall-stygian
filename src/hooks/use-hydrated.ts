import { useSyncExternalStore } from "react"

function subscribe() {
  return () => null
}

export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
}
