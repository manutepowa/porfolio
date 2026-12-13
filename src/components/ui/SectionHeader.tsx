type SectionHeaderProps = {
  title: string
}

export function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <header className="mb-8 flex items-center gap-3 sm:mb-10">
      <span
        aria-hidden="true"
        className="font-mono text-xl font-semibold text-accent sm:text-2xl"
      >
        {"//"}
      </span>
      <h2 className="font-pixel text-xl tracking-tight text-ink sm:text-2xl">
        {title}
      </h2>
      <span aria-hidden="true" className="h-px flex-1 bg-ink/10" />
    </header>
  )
}
