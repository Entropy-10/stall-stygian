"use client"

import { useState } from "react"
import type { ReactElement } from "react"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog"

import { MatchForm } from "./match-form"
import type { MatchList } from "./queries"

interface MatchDialogProps {
  match?: MatchList[number]
  trigger: ReactElement
}

export function MatchDialog({ match, trigger }: MatchDialogProps) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger} />

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{match ? "Edit Match" : "New Match"}</DialogTitle>
        </DialogHeader>

        <MatchForm match={match} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}
