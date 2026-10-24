import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import type { Experience } from '@/lib/types'

export function ExperienceSection({ experiences }: { experiences: Experience[] }) {
  return (
    <section id="experience" className="relative py-24 md:py-36 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          index="03"
          label="Experience"
          title="The road so far"
        />

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-1/2"
          />
          <div className="space-y-12 md:space-y-0">
            {experiences.map((exp, i) => (
              <Reveal key={exp.id} delay={i * 0.1}>
                <div
                  className={`relative flex flex-col gap-2 pl-10 md:w-1/2 md:pl-0 ${
                    i % 2 === 0
                      ? 'md:pr-16 md:text-right'
                      : 'md:ml-auto md:pl-16'
                  } md:pb-16`}
                >
                  <span
                    aria-hidden
                    className={`absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 border-brand bg-background ${
                      i % 2 === 0
                        ? 'md:left-auto md:-right-[7.5px]'
                        : 'md:-left-[7.5px]'
                    }`}
                  />
                  <span className="font-display text-sm font-semibold text-brand">
                    {exp.period}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-bold">
                    {exp.role}
                  </h3>
                  <span className="text-sm font-medium text-muted-foreground">{exp.org}</span>
                  <p className="mt-2 text-sm md:text-base leading-relaxed text-muted-foreground">
                    {exp.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
