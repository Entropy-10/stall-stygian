import { SignInButton } from "@/components/auth/sign-in-button"

export default function Unauthorized() {
  return (
    <main className="mx-auto flex w-full max-w-284 flex-col items-start gap-4 px-4 py-10">
      <h2 className="text-xl font-bold tracking-tight">Sign in required</h2>
      <p className="text-muted-foreground">
        You need to sign in to view this page.
      </p>
      <SignInButton />
    </main>
  )
}
