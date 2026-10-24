export function Footer() {
  return (
    <footer className="border-t border-border/50 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <span className="font-display text-sm font-bold">
          mouad<span className="text-brand">.</span>grich
        </span>
        <p className="text-xs text-muted-foreground">
          Designed & built with obsession in Marrakech — {new Date().getFullYear()}
        </p>
        <a
          href="#top"
          className="text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-brand"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
