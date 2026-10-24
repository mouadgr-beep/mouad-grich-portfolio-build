'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Skill } from '@/lib/types'

gsap.registerPlugin(ScrollTrigger)

export function Skills({ skills }: { skills: Skill[] }) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-skill-bar]').forEach((bar) => {
        const level = bar.dataset.level ?? '0'
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: `${level}%`,
            duration: 1.4,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 92%',
              once: true,
            },
          }
        )
      })
    }, rootRef)
    return () => ctx.revert()
  }, [skills])

  return (
    <section className="relative py-24 md:py-36 border-t border-border/50">
      <div ref={rootRef} className="mx-auto max-w-7xl px-6">
        <div className="mb-12 md:mb-16 flex items-end justify-between">
          <h3 className="font-display text-2xl md:text-4xl font-bold tracking-tight">
            Tools of the trade
          </h3>
          <span className="hidden md:block text-sm text-muted-foreground">
            Proficiency, honestly rated
          </span>
        </div>

        <div className="grid gap-x-16 gap-y-8 md:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.id} className="group">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="font-medium text-foreground group-hover:text-brand transition-colors">
                  {skill.name}
                </span>
                <span className="font-display text-sm font-semibold text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
                <div
                  data-skill-bar
                  data-level={skill.level}
                  className="h-full rounded-full bg-gradient-to-r from-brand/60 to-brand"
                  style={{ width: 0 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
