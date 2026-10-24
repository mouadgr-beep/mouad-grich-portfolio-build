'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'
import type { Project, ProjectCategory } from '@/lib/types'
import { ProjectModal } from '@/components/project-modal'

gsap.registerPlugin(ScrollTrigger)

const filters: { value: ProjectCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All work' },
  { value: 'sports', label: 'Sports' },
  { value: 'brand', label: 'Brand' },
  { value: 'cultural', label: 'Cultural' },
]

const categoryStyles: Record<ProjectCategory, string> = {
  sports: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  brand: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  cultural: 'bg-brand/15 text-brand border-brand/30',
}

export function Projects({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<ProjectCategory | 'all'>('all')
  const [selected, setSelected] = useState<Project | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const visible = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active, projects]
  )

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return
    const cards = grid.querySelectorAll('[data-project-card]')
    gsap.fromTo(
      cards,
      { opacity: 0, y: 30, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out', overwrite: true }
    )
  }, [active])

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-project-card]',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: grid, start: 'top 85%', once: true },
        }
      )
    }, grid)
    return () => ctx.revert()
  }, [])

  return (
    <section id="work" className="relative py-24 md:py-36 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 md:mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="font-display text-sm font-semibold text-brand">02</span>
              <span className="h-px w-12 bg-brand/50" />
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
                Selected Work
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
              Posters with a pulse
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f.value}
                role="tab"
                aria-selected={active === f.value}
                onClick={() => setActive(f.value)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-all',
                  active === f.value
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground'
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div ref={gridRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <button
              key={project.id}
              data-project-card
              onClick={() => setSelected(project)}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card text-left transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span
                    className={cn(
                      'mb-3 inline-block rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider backdrop-blur-sm',
                      categoryStyles[project.category]
                    )}
                  >
                    {project.category}
                  </span>
                  <h3 className="font-display text-lg md:text-xl font-bold leading-snug text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/60">{project.year}</p>
                </div>
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white opacity-0 backdrop-blur-sm transition-all group-hover:opacity-100">
                  <span aria-hidden>↗</span>
                  <span className="sr-only">Open case study</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
