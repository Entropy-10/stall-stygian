import { SignInButton } from "@/components/auth/sign-in-button"

export default function StaffUnauthorized() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h2 className="text-xl font-bold tracking-tight">Sign in required</h2>
      <p className="text-muted-foreground">
        You need to sign in to view the staff pages.
      </p>
      <SignInButton />
    </div>
  )
}
