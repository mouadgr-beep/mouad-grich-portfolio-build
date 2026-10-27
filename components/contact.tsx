'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Reveal } from '@/components/reveal'

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/mou34d_grh?exln=czdlNmQydjIyODV3', handle: '@mouadgrich' },
  { label: 'Behance', href: 'https://www.behance.net/mouadgrich1', handle: '/mouadgrich' },
  { label: 'Linkdin', href: 'https://www.linkedin.com/in/mouad-grich-9076733a4?utm_source=share_via&utm_content=profile&utm_medium=member_android', handle: '@mouadgrich' },
]

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')

    const supabase = createClient()
    const { error } = await supabase.from('messages').insert({ name, email, message })

    if (error) {
      setStatus('error')
      return
    }
    setStatus('sent')
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section id="contact" className="relative py-24 md:py-36 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <Reveal>
              <div className="flex items-center gap-4 mb-6">
                <span className="font-display text-sm font-semibold text-brand">04</span>
                <span className="h-px w-12 bg-brand/50" />
                <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
                  Contact
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-balance">
                Let&apos;s make something worth staring at
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-base md:text-lg leading-relaxed text-muted-foreground">
                Have a campaign, a match-day, or a brand that needs a visual with actual
                personality? My inbox is open.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 space-y-4">
                <a
                  href="mailto:hello@mouadgrich.com"
                  className="group inline-flex items-center gap-3 text-lg font-medium text-foreground"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors group-hover:border-brand group-hover:text-brand">
                    ✉
                  </span>
                  hello@mouadgrich.com
                </a>
                <div className="flex flex-wrap gap-3 pt-4">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-brand hover:text-brand"
                    >
                      {s.label} <span className="text-xs opacity-60">{s.handle}</span>
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6 md:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Name</span>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-brand"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Email</span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-brand"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">Message</span>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project..."
                  className="resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-brand"
                />
              </label>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-brand px-8 py-4 font-display text-sm font-bold uppercase tracking-wider text-brand-foreground transition-transform hover:scale-[1.02] disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending...' : 'Send message'}
              </button>
              {status === 'sent' && (
                <p className="text-center text-sm font-medium text-emerald-400">
                  Message sent — I&apos;ll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="text-center text-sm font-medium text-destructive">
                  Something went wrong. Please try again or email me directly.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
