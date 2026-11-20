import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function StaffForbidden() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h2 className="text-xl font-bold tracking-tight">Staff only</h2>
      <p className="text-muted-foreground">
        Your account doesn&apos;t have access to the staff pages.
      </p>
      <Button nativeButton={false} render={<Link href="/">Return home</Link>} />
    </div>
  )
}
