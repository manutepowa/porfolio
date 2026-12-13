import { useEffect, useState, type ReactNode } from "react"

const navigation = [
  { id: "proyectos", label: "Proyectos" },
  { id: "open-source", label: "Open source" },
  { id: "experiencia", label: "Experiencia" },
  { id: "contacto", label: "Contacto ↓" },
]

export function PageShell({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<string>()

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id))
    const updateSection = () => {
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      let current: string | undefined
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= window.innerHeight / 3) {
          current = section.id
        }
      }
      setActiveSection(atBottom ? "contacto" : current)
    }

    updateSection()
    window.addEventListener("scroll", updateSection, { passive: true })
    window.addEventListener("resize", updateSection)
    return () => {
      window.removeEventListener("scroll", updateSection)
      window.removeEventListener("resize", updateSection)
    }
  }, [])

  return (
    <div className="relative isolate min-h-screen bg-bg text-ink" id="inicio">
      <a
        className="sr-only z-50 bg-accent px-4 py-2 font-mono text-sm font-semibold text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        href="#contenido"
      >
        Saltar al contenido
      </a>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_320px,rgba(245,158,11,0.025),transparent_48rem)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(rgba(245,245,244,0.55)_1px,transparent_1px)] [background-size:6px_6px]" />

      <header className="top-0 z-20 border-b border-ink/10 bg-bg md:sticky">
        <div className="mx-auto flex max-w-5xl flex-col px-6 py-2 font-mono sm:px-8 md:min-h-20 md:flex-row md:items-center md:justify-between md:gap-4 lg:px-10">
          <a
            href="#inicio"
            aria-label="mtercero.dev · Inicio"
            className="inline-flex min-h-12 w-fit items-center gap-3 text-sm font-semibold"
          >
            <svg aria-hidden="true" className="size-8 text-accent" viewBox="0 0 16 16" fill="currentColor">
              <path fillRule="evenodd" d="M1 1h14v11H1zM2 2v9h12V2zM0 13h16v2H0z" />
              <path d="M4 4h1v1h1v1h1v1H6v1H5v1H4V8h1V7h1V6H5V5H4zM8 8h4v1H8z" />
            </svg>
            <span>mtercero<span className="text-accent">.dev</span></span>
          </a>
          <nav
            aria-label="Navegación principal"
            className="flex flex-wrap gap-x-4 text-xs font-medium text-ink-dim sm:justify-between md:gap-x-5 lg:gap-x-8"
          >
            {navigation.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                className="inline-flex min-h-12 items-center decoration-accent decoration-2 underline-offset-8 last:text-accent hover:text-ink aria-[current=location]:text-ink aria-[current=location]:underline"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main
        className="mx-auto max-w-5xl px-6 pt-8 sm:px-8 md:pt-16 lg:px-10"
        id="contenido"
        tabIndex={-1}
      >
        {children}
      </main>
    </div>
  )
}
