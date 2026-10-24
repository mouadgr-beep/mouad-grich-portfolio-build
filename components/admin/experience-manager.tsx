'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { Experience } from '@/lib/types'

const emptyForm = { role: '', org: '', period: '', description: '' }

export function ExperienceManager({ initialExperiences }: { initialExperiences: Experience[] }) {
  const router = useRouter()
  const [experiences, setExperiences] = useState(initialExperiences)
  const [editing, setEditing] = useState<Experience | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [formOpen, setFormOpen] = useState(false)
  const [saving, setSaving] = useState(false)

  function openCreate() {
    setEditing(null)
    setForm(emptyForm)
    setFormOpen(true)
  }

  function openEdit(exp: Experience) {
    setEditing(exp)
    setForm({ role: exp.role, org: exp.org, period: exp.period, description: exp.description })
    setFormOpen(true)
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const supabase = createClient()

    if (editing) {
      await supabase.from('experiences').update(form).eq('id', editing.id)
    } else {
      const maxOrder = Math.max(0, ...experiences.map((x) => x.sort_order))
      await supabase.from('experiences').insert({ ...form, sort_order: maxOrder + 1 })
    }

    setSaving(false)
    setFormOpen(false)
    const { data } = await supabase.from('experiences').select('*').order('sort_order')
    setExperiences((data as Experience[]) ?? [])
    router.refresh()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this experience entry?')) return
    const supabase = createClient()
    await supabase.from('experiences').delete().eq('id', id)
    setExperiences((prev) => prev.filter((x) => x.id !== id))
    router.refresh()
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Experience</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {experiences.length} timeline entr{experiences.length === 1 ? 'y' : 'ies'}
          </p>
        </div>
        <button
          onClick={openCreate}
          className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-brand-foreground transition-transform hover:scale-105"
        >
          + New entry
        </button>
      </div>

      <div className="space-y-4">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <span className="font-display text-xs font-semibold text-brand">{exp.period}</span>
              <h3 className="font-display text-lg font-bold">{exp.role}</h3>
              <p className="text-sm text-muted-foreground">{exp.org}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => openEdit(exp)}
                className="rounded-full border border-border px-4 py-2 text-xs font-medium transition-colors hover:border-foreground"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(exp.id)}
                className="rounded-full border border-destructive/30 px-4 py-2 text-xs font-medium text-destructive transition-colors hover:bg-destructive hover:text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {formOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setFormOpen(false)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 md:p-8"
          >
            <h2 className="font-display text-xl font-bold">
              {editing ? 'Edit entry' : 'New entry'}
            </h2>
            <div className="mt-6 grid gap-5">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">Role</span>
                <input
                  required
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand"
                />
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Organization</span>
                  <input
                    required
                    value={form.org}
                    onChange={(e) => setForm({ ...form, org: e.target.value })}
                    className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Period</span>
                  <input
                    required
                    value={form.period}
                    onChange={(e) => setForm({ ...form, period: e.target.value })}
                    placeholder="2024 — Present"
                    className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">Description</span>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand"
                />
              </label>
            </div>
            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-full border border-border px-6 py-3 text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-brand-foreground disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
