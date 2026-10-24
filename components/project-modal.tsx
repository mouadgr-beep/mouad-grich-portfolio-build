'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import type { Project } from '@/lib/types'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!project) return

    document.body.style.overflow = 'hidden'
    const overlay = overlayRef.current
    const panel = panelRef.current
    if (overlay && panel) {
      gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3 })
      gsap.fromTo(
        panel,
        { opacity: 0, y: 60, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'power3.out' }
      )
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-[70] flex items-end md:items-center justify-center bg-black/70 backdrop-blur-sm p-0 md:p-8"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        data-lenis-prevent
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl md:rounded-3xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/80"
        >
          ✕
        </button>

        <div className="grid overflow-y-auto md:grid-cols-2">
          <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[70vh]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col gap-6 p-6 md:p-10">
            <div>
              <div className="mb-3 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="rounded-full border border-brand/40 bg-brand/10 px-3 py-1 font-semibold uppercase tracking-wider text-brand">
                  {project.category}
                </span>
                <span>{project.year}</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold leading-tight">
                {project.title}
              </h3>
            </div>

            <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            {project.challenge && (
              <div>
                <h4 className="mb-2 font-display text-sm font-bold uppercase tracking-wider text-brand">
                  The challenge
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{project.challenge}</p>
              </div>
            )}

            {project.solution && (
              <div>
                <h4 className="mb-2 font-display text-sm font-bold uppercase tracking-wider text-brand">
                  The approach
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{project.solution}</p>
              </div>
            )}

            {project.tools.length > 0 && (
              <div className="mt-auto pt-4 border-t border-border">
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Tools used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-foreground"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
