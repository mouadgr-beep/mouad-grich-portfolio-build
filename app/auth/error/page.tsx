import Link from 'next/link'

export default function AuthErrorPage() {
  return (
    <main className="flex min-h-svh items-center justify-center px-6">
      <div className="w-full max-w-sm text-center">
        <h1 className="font-display text-3xl font-bold">Something went wrong</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          The authentication link is invalid or has expired. Please try signing in again.
        </p>
        <Link
          href="/auth/login"
          className="mt-8 inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
        >
          Back to sign in
        </Link>
      </div>
    </main>
  )
}
