'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'

const tabs = [
  { href: '/admin', label: 'Projects' },
  { href: '/admin/experience', label: 'Experience' },
  { href: '/admin/skills', label: 'Skills' },
  { href: '/admin/messages', label: 'Messages' },
]

export function AdminNav({ email }: { email: string }) {
  const pathname = usePathname()
  const router = useRouter()

  async function handleSignOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-8">
          <Link href="/admin" className="font-display text-lg font-bold">
            mouad<span className="text-brand">.</span>admin
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {tabs.map((tab) => (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                  pathname === tab.href
                    ? 'bg-foreground text-background'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {tab.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:block text-xs text-muted-foreground">{email}</span>
          <Link
            href="/"
            className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            View site
          </Link>
          <button
            onClick={handleSignOut}
            className="rounded-full border border-border px-4 py-2 text-xs font-semibold transition-colors hover:border-destructive hover:text-destructive"
          >
            Sign out
          </button>
        </div>
      </div>
      <nav className="md:hidden flex gap-1 overflow-x-auto px-6 pb-3">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors',
              pathname === tab.href
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
