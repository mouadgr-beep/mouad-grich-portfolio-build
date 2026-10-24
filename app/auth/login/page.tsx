'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError('Invalid email or password')
      setLoading(false)
      return
    }

    const next = searchParams.get('next') ?? '/admin'
    router.push(next)
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-5">
      <div className="text-center">
        <Link href="/" className="font-display text-xl font-bold">
          mouad<span className="text-brand">.</span>grich
        </Link>
        <h1 className="mt-6 font-display text-2xl font-bold">Admin sign in</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Manage your portfolio content
        </p>
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Email</span>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          autoComplete="email"
          className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Password</span>
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          autoComplete="current-password"
          className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
        />
      </label>

      {error && (
        <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-brand px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-brand-foreground transition-transform hover:scale-[1.02] disabled:opacity-60"
      >
        {loading ? 'Signing in...' : 'Sign in'}
      </button>

      <Link
        href="/"
        className="text-center text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        ← Back to portfolio
      </Link>
    </form>
  )
}

export default function LoginPage() {
  return (
    <main className="flex min-h-svh items-center justify-center px-6">
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  )
}
