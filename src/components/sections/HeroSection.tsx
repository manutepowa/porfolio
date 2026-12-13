import type { Identity, Hero } from "../../types/portfolio"
import { Avatar } from "../ui/Avatar"
import { TypeScript } from "../icons/tech/TypeScript"
import { Nodejs } from "../icons/tech/Nodejs"
import { ReactIcon } from "../icons/tech/ReactIcon"
import { PayloadCMS } from "../icons/tech/PayloadCMS"
import { Drupal } from "../icons/tech/Drupal"

const techStack = [
  {
    Icon: TypeScript,
    label: "TypeScript",
    url: "https://www.typescriptlang.org/",
    iconClassName: "size-6 rounded-sm",
  },
  {
    Icon: Nodejs,
    label: "Node.js",
    url: "https://nodejs.org/",
    iconClassName: "h-6 w-auto",
  },
  {
    Icon: ReactIcon,
    label: "React",
    url: "https://react.dev/",
    iconClassName: "size-6",
  },
  {
    Icon: PayloadCMS,
    label: "Payload CMS",
    url: "https://payloadcms.com/",
    iconClassName: "size-6",
  },
  {
    Icon: Drupal,
    label: "Drupal",
    url: "https://www.drupal.org/",
    iconClassName: "size-6",
  },
]

type HeroSectionProps = {
  contactUrl: string
  identity: Identity
  hero: Hero
}

export function HeroSection({ contactUrl, identity, hero }: HeroSectionProps) {
  return (
    <section
      className="grid grid-cols-1 gap-7 pb-16 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-x-8 md:pb-20 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-x-16"
      aria-labelledby="nombre"
    >
      <p className="font-mono text-sm leading-normal text-ink-dim">
        <span className="text-accent">{">"}</span>{" "}
        {identity.nickname}@{identity.location.city.toLowerCase()}:~${" "}
        <span className="text-ink">whoami</span>
      </p>
      <h1 id="nombre" className="retro-title max-w-[28.5rem]">
        <span className="sr-only">{identity.name}</span>
        <img src="/manuel-tercero.svg" className="w-full" width="456" height="160" alt="" />
      </h1>

      <aside
        className="retro-profile w-full max-w-48 self-center border border-accent bg-bg sm:max-w-64 md:col-start-2 md:row-span-4 md:row-start-1 md:max-w-none"
        aria-label="Perfil y herramientas principales"
      >
        <div className="retro-window-bar bg-accent font-bold text-bg" aria-hidden="true">
          manuel.bmp
        </div>
        <Avatar identity={identity} />
        <details className="group border-t border-ink/10 font-mono text-xs">
          <summary className="flex min-h-10 cursor-pointer list-none flex-wrap items-center justify-between gap-x-2 px-3 hover:text-accent [&::-webkit-details-marker]:hidden">
            {identity.location.city}, {identity.location.country}
            <span className="text-ink-dim">
              Herramientas{" "}
              <span aria-hidden="true" className="inline-block text-accent group-open:rotate-45">+</span>
            </span>
          </summary>
          <ul className="flex flex-wrap justify-center gap-2 px-3 pb-3" aria-label="Tecnologías principales">
            {techStack.map(({ Icon, label, url, iconClassName }) => (
              <li key={label}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Abrir la página oficial de ${label}`}
                  title={label}
                  className="flex size-8 items-center justify-center opacity-70 hover:opacity-100 focus-visible:opacity-100"
                >
                  <Icon className={iconClassName} />
                </a>
              </li>
            ))}
          </ul>
        </details>
      </aside>

      <div className="max-w-lg">
        <p className="mb-3 text-pretty font-mono text-base leading-normal font-medium sm:text-lg sm:leading-normal">
          {identity.role}
        </p>
        <p className="text-pretty leading-7 text-ink-dim">{hero.description}</p>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-sm font-semibold sm:gap-x-6">
        <a
          className="inline-flex min-h-12 items-center gap-3 bg-accent px-4 text-bg hover:bg-accent-soft"
          href="#proyectos"
        >
          Ver proyectos <span aria-hidden="true">↓</span>
        </a>
        <a
          className="inline-flex min-h-12 items-center gap-3 hover:text-accent-soft"
          href={contactUrl}
        >
          Escríbeme <span aria-hidden="true" className="text-accent">↗</span>
        </a>
      </div>
    </section>
  )
}
