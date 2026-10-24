'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'
import type { Message } from '@/lib/types'

export function MessagesManager({ initialMessages }: { initialMessages: Message[] }) {
  const router = useRouter()
  const [messages, setMessages] = useState(initialMessages)

  async function toggleRead(message: Message) {
    const supabase = createClient()
    await supabase.from('messages').update({ read: !message.read }).eq('id', message.id)
    setMessages((prev) =>
      prev.map((m) => (m.id === message.id ? { ...m, read: !m.read } : m))
    )
    router.refresh()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this message?')) return
    const supabase = createClient()
    await supabase.from('messages').delete().eq('id', id)
    setMessages((prev) => prev.filter((m) => m.id !== id))
    router.refresh()
  }

  const unread = messages.filter((m) => !m.read).length

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">Messages</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {unread} unread of {messages.length} total
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-16 text-center">
          <p className="text-muted-foreground">No messages yet. They&apos;ll appear here when someone writes through the contact form.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'rounded-2xl border bg-card p-5 transition-colors',
                message.read ? 'border-border' : 'border-brand/40 bg-brand/[0.03]'
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-base font-bold">{message.name}</h3>
                    {!message.read && (
                      <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-foreground">
                        New
                      </span>
                    )}
                  </div>
                  <a
                    href={`mailto:${message.email}`}
                    className="text-sm text-brand hover:underline"
                  >
                    {message.email}
                  </a>
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Date(message.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {message.message}
              </p>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => toggleRead(message)}
                  className="rounded-full border border-border px-4 py-1.5 text-xs font-medium transition-colors hover:border-foreground"
                >
                  Mark as {message.read ? 'unread' : 'read'}
                </button>
                <a
                  href={`mailto:${message.email}?subject=Re: Portfolio inquiry`}
                  className="rounded-full border border-border px-4 py-1.5 text-xs font-medium transition-colors hover:border-brand hover:text-brand"
                >
                  Reply
                </a>
                <button
                  onClick={() => handleDelete(message.id)}
                  className="ml-auto rounded-full border border-destructive/30 px-4 py-1.5 text-xs font-medium text-destructive transition-colors hover:bg-destructive hover:text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
