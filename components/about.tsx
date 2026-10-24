import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const stats = [
  { value: '14+', label: 'Poster projects' },
  { value: '3', label: 'Design disciplines' },
  { value: '2+', label: 'Years creating' },
  { value: '∞', label: 'Ideas per day' },
]

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="01"
          label="About"
          title="Design that speaks before words do"
        />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="space-y-6 text-base md:text-lg leading-relaxed text-muted-foreground">
            <Reveal>
              <p>
                I&apos;m <span className="text-foreground font-semibold">Mouad Grich</span>, a
                graphic designer and visual artist based in Marrakech, Morocco. I turn ideas
                into posters people actually stop for — match-day graphics that feel like
                movie posters, product ads with editorial polish, and cultural visuals with
                a sense of humor.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                My work lives at the intersection of{' '}
                <span className="text-foreground font-semibold">sports culture</span>,{' '}
                <span className="text-foreground font-semibold">brand storytelling</span>, and{' '}
                <span className="text-foreground font-semibold">Moroccan identity</span>. Whether
                it&apos;s a Dune-inspired football poster or a tajine ad shot like a film still,
                the goal is always the same: make it impossible to scroll past.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Currently studying design at CMC Marrakech while taking on freelance projects
                for clients who want work with personality — not templates.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08} className="bg-card">
                <div className="flex h-full flex-col justify-center gap-2 p-8 md:p-10">
                  <span className="font-display text-4xl md:text-5xl font-bold text-brand">
                    {stat.value}
                  </span>
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
