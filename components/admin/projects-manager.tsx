'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'
import type { Project, ProjectCategory } from '@/lib/types'

const emptyForm = {
  title: '',
  category: 'cultural' as ProjectCategory,
  year: new Date().getFullYear().toString(),
  image: '',
  description: '',
  challenge: '',
  solution: '',
  tools: '',
  published: true,
}

export function ProjectsManager({ initialProjects }: { initialProjects: Project[] }) {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [projects, setProjects] = useState(initialProjects)
  const [editing, setEditing] = useState<Project | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [formOpen, setFormOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function openCreate() {
    setEditing(null)
    setForm(emptyForm)
    setError(null)
    setFormOpen(true)
  }

  function openEdit(project: Project) {
    setEditing(project)
    setForm({
      title: project.title,
      category: project.category,
      year: project.year,
      image: project.image,
      description: project.description,
      challenge: project.challenge,
      solution: project.solution,
      tools: project.tools.join(', '),
      published: project.published,
    })
    setError(null)
    setFormOpen(true)
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError(null)

    const supabase = createClient()
    const ext = file.name.split('.').pop()
    const path = `${crypto.randomUUID()}.${ext}`

    const { error: uploadError } = await supabase.storage
      .from('portfolio-images')
      .upload(path, file, { cacheControl: '3600', upsert: false })

    if (uploadError) {
      setError(`Upload failed: ${uploadError.message}`)
      setUploading(false)
      return
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from('portfolio-images').getPublicUrl(path)

    setForm((f) => ({ ...f, image: publicUrl }))
    setUploading(false)
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)

    const supabase = createClient()
    const payload = {
      title: form.title,
      category: form.category,
      year: form.year,
      image: form.image,
      description: form.description,
      challenge: form.challenge,
      solution: form.solution,
      tools: form.tools
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      published: form.published,
    }

    if (editing) {
      const { error } = await supabase.from('projects').update(payload).eq('id', editing.id)
      if (error) {
        setError(error.message)
        setSaving(false)
        return
      }
    } else {
      const maxOrder = Math.max(0, ...projects.map((p) => p.sort_order))
      const { error } = await supabase
        .from('projects')
        .insert({ ...payload, sort_order: maxOrder + 1 })
      if (error) {
        setError(error.message)
        setSaving(false)
        return
      }
    }

    setSaving(false)
    setFormOpen(false)
    router.refresh()
    const { data } = await supabase.from('projects').select('*').order('sort_order')
    setProjects((data as Project[]) ?? [])
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this project? This cannot be undone.')) return
    const supabase = createClient()
    await supabase.from('projects').delete().eq('id', id)
    setProjects((prev) => prev.filter((p) => p.id !== id))
    router.refresh()
  }

  async function togglePublished(project: Project) {
    const supabase = createClient()
    await supabase.from('projects').update({ published: !project.published }).eq('id', project.id)
    setProjects((prev) =>
      prev.map((p) => (p.id === project.id ? { ...p, published: !p.published } : p))
    )
    router.refresh()
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Projects</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {projects.length} project{projects.length === 1 ? '' : 's'} in your portfolio
          </p>
        </div>
        <button
          onClick={openCreate}
          className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-brand-foreground transition-transform hover:scale-105"
        >
          + New project
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className={cn(
              'group overflow-hidden rounded-2xl border border-border bg-card transition-opacity',
              !project.published && 'opacity-50'
            )}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-sm font-bold leading-snug">{project.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {project.category} · {project.year}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <button
                  onClick={() => openEdit(project)}
                  className="rounded-full border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:border-foreground"
                >
                  Edit
                </button>
                <button
                  onClick={() => togglePublished(project)}
                  className="rounded-full border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:border-foreground"
                >
                  {project.published ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="ml-auto rounded-full border border-destructive/30 px-3 py-1.5 text-xs font-medium text-destructive transition-colors hover:bg-destructive hover:text-white"
                >
                  Delete
                </button>
              </div>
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
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border bg-card p-6 md:p-8"
          >
            <h2 className="font-display text-xl font-bold">
              {editing ? 'Edit project' : 'New project'}
            </h2>

            <div className="mt-6 grid gap-5">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">Title</span>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand"
                />
              </label>

              <div className="grid gap-5 sm:grid-cols-3">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Category</span>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value as ProjectCategory })
                    }
                    className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand"
                  >
                    <option value="sports">Sports</option>
                    <option value="brand">Brand</option>
                    <option value="cultural">Cultural</option>
                  </select>
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Year</span>
                  <input
                    required
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Published</span>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, published: !form.published })}
                    className={cn(
                      'rounded-xl border px-4 py-3 text-sm font-medium transition-colors',
                      form.published
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                        : 'border-input bg-background text-muted-foreground'
                    )}
                  >
                    {form.published ? 'Visible' : 'Hidden'}
                  </button>
                </label>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium">Image</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="rounded-xl border border-dashed border-border px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-brand hover:text-brand disabled:opacity-50"
                  >
                    {uploading ? 'Uploading...' : 'Upload image'}
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <span className="text-xs text-muted-foreground">or paste a URL below</span>
                </div>
                <input
                  required
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="/posters/example.jpg or https://..."
                  className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand"
                />
                {form.image && (
                  <div className="relative mt-2 aspect-video w-48 overflow-hidden rounded-xl border border-border">
                    <Image src={form.image} alt="Preview" fill className="object-cover" unoptimized />
                  </div>
                )}
              </div>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">Description</span>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand"
                />
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Challenge</span>
                  <textarea
                    rows={3}
                    value={form.challenge}
                    onChange={(e) => setForm({ ...form, challenge: e.target.value })}
                    className="resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-medium">Solution</span>
                  <textarea
                    rows={3}
                    value={form.solution}
                    onChange={(e) => setForm({ ...form, solution: e.target.value })}
                    className="resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">Tools (comma separated)</span>
                <input
                  value={form.tools}
                  onChange={(e) => setForm({ ...form, tools: e.target.value })}
                  placeholder="Photoshop, Illustrator"
                  className="rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-brand"
                />
              </label>
            </div>

            {error && (
              <p className="mt-4 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {error}
              </p>
            )}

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
                disabled={saving || uploading}
                className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-brand-foreground disabled:opacity-60"
              >
                {saving ? 'Saving...' : editing ? 'Save changes' : 'Create project'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
