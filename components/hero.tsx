'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const marqueeItems = [
  'Sports Posters',
  'Brand Campaigns',
  'Cultural Visuals',
  'Photo Manipulation',
  'Art Direction',
  'Social Media Design',
]

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        '[data-hero="line"]',
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, stagger: 0.12 },
        0.2
      )
        .fromTo(
          '[data-hero="meta"]',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          0.9
        )
        .fromTo(
          '[data-hero="marquee"]',
          { opacity: 0 },
          { opacity: 1, duration: 1 },
          1.2
        )
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="top" ref={rootRef} className="relative flex min-h-svh flex-col overflow-hidden">
      {/* Backdrop typography */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span className="font-display text-[38vw] font-extrabold leading-none tracking-tighter text-foreground/[0.025] select-none">
          MG
        </span>
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-32 pb-16">
        <div className="overflow-hidden">
          <p data-hero="line" className="mb-6 flex items-center gap-3 text-sm md:text-base">
            <span className="inline-block h-2 w-2 rounded-full bg-brand" />
            <span className="font-medium uppercase tracking-[0.3em] text-muted-foreground">
              Marrakech, Morocco
            </span>
          </p>
        </div>

        <h1 className="font-display font-extrabold leading-[0.95] tracking-tight">
          <span className="block overflow-hidden">
            <span data-hero="line" className="block text-[13vw] md:text-[9vw] lg:text-[8vw]">
              MOUAD GRICH
            </span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero="line" className="block text-[13vw] md:text-[9vw] lg:text-[8vw] text-brand">
              VISUAL ARTIST
            </span>
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p data-hero="meta" className="max-w-md text-base md:text-lg leading-relaxed text-muted-foreground">
            Graphic designer crafting scroll-stopping posters and campaigns for sports,
            brands, and culture — from the heart of Marrakech to feeds everywhere.
          </p>
          <div data-hero="meta" className="flex items-center gap-6">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-full border border-foreground/20 px-6 py-3 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
            >
              View work
              <span className="transition-transform group-hover:translate-y-0.5">↓</span>
            </a>
            <div className="hidden md:flex flex-col text-xs text-muted-foreground">
              <span>14+ projects</span>
              <span>3 disciplines</span>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div data-hero="marquee" className="relative border-t border-border/50 py-5 overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-8 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {item}
              <span className="text-brand">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
