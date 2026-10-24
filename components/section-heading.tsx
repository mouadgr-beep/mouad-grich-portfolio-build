import { Reveal } from '@/components/reveal'

interface SectionHeadingProps {
  index: string
  label: string
  title: string
  description?: string
}

export function SectionHeading({ index, label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12 md:mb-20">
      <Reveal>
        <div className="flex items-center gap-4 mb-6">
          <span className="font-display text-sm font-semibold text-brand">{index}</span>
          <span className="h-px w-12 bg-brand/50" />
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            {label}
          </span>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
