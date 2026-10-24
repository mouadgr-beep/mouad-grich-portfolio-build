'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { Skill } from '@/lib/types'

export function SkillsManager({ initialSkills }: { initialSkills: Skill[] }) {
  const router = useRouter()
  const [skills, setSkills] = useState(initialSkills)
  const [name, setName] = useState('')
  const [level, setLevel] = useState(80)
  const [adding, setAdding] = useState(false)

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    setAdding(true)
    const supabase = createClient()
    const maxOrder = Math.max(0, ...skills.map((s) => s.sort_order))
    await supabase.from('skills').insert({ name, level, sort_order: maxOrder + 1 })
    const { data } = await supabase.from('skills').select('*').order('sort_order')
    setSkills((data as Skill[]) ?? [])
    setName('')
    setLevel(80)
    setAdding(false)
    router.refresh()
  }

  async function handleLevelChange(skill: Skill, newLevel: number) {
    const supabase = createClient()
    setSkills((prev) => prev.map((s) => (s.id === skill.id ? { ...s, level: newLevel } : s)))
    await supabase.from('skills').update({ level: newLevel }).eq('id', skill.id)
    router.refresh()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this skill?')) return
    const supabase = createClient()
    await supabase.from('skills').delete().eq('id', id)
    setSkills((prev) => prev.filter((s) => s.id !== id))
    router.refresh()
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">Skills</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {skills.length} skill{skills.length === 1 ? '' : 's'} — drag sliders to adjust levels
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="mb-8 flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-end"
      >
        <label className="flex flex-1 flex-col gap-2">
          <span className="text-sm font-medium">Skill name</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Adobe Photoshop"
            className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand"
          />
        </label>
        <label className="flex flex-col gap-2 sm:w-48">
          <span className="text-sm font-medium">Level — {level}%</span>
          <input
            type="range"
            min={0}
            max={100}
            value={level}
            onChange={(e) => setLevel(Number(e.target.value))}
            className="accent-[var(--brand)]"
          />
        </label>
        <button
          type="submit"
          disabled={adding}
          className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-brand-foreground disabled:opacity-60"
        >
          {adding ? 'Adding...' : '+ Add skill'}
        </button>
      </form>

      <div className="space-y-3">
        {skills.map((skill) => (
          <div
            key={skill.id}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4"
          >
            <span className="w-40 shrink-0 truncate text-sm font-medium">{skill.name}</span>
            <input
              type="range"
              min={0}
              max={100}
              value={skill.level}
              onChange={(e) => handleLevelChange(skill, Number(e.target.value))}
              className="flex-1 accent-[var(--brand)]"
              aria-label={`${skill.name} level`}
            />
            <span className="w-12 text-right font-display text-sm font-semibold text-muted-foreground">
              {skill.level}%
            </span>
            <button
              onClick={() => handleDelete(skill.id)}
              aria-label={`Delete ${skill.name}`}
              className="rounded-full border border-destructive/30 px-3 py-1.5 text-xs font-medium text-destructive transition-colors hover:bg-destructive hover:text-white"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
