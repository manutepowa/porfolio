import type { OpenSource } from "../../types/portfolio"
import { ExternalLink } from "../ui/ExternalLink"
import { SectionHeader } from "../ui/SectionHeader"

type OpenSourceSectionProps = {
  openSource: OpenSource
}

const statusLabels = {
  active: "Mantenido",
  maintenance: "Mantenimiento",
  archived: "Archivado",
} as const

export function OpenSourceSection({ openSource }: OpenSourceSectionProps) {
  return (
    <section className="pb-16 md:pb-24" id="open-source">
      <SectionHeader title="Open source" />

      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        {openSource.projects.map((project) => (
          <article key={project.id}>
            <h3 className="mb-2 font-mono text-lg leading-normal font-semibold wrap-anywhere">
              <span aria-hidden="true" className="text-accent">~/</span>{" "}
              {project.name}
            </h3>
            <p className="max-w-2xl text-base leading-7 text-pretty text-ink-dim">
              {project.description}
            </p>
            {project.installCommand && (
              <code className="mt-4 block bg-surface p-4 font-mono text-sm leading-normal wrap-anywhere text-ink">
                <span aria-hidden="true" className="text-accent">$ </span>
                {project.installCommand}
              </code>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-sm">
              <ExternalLink label="Código" url={project.repositoryUrl} />
              {project.packageUrl && (
                <ExternalLink label="npm" url={project.packageUrl} />
              )}
              <span className="text-xs text-ink-dim">
                {statusLabels[project.status]} · {project.license}
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex justify-end font-mono text-sm">
        <ExternalLink
          className="font-mono"
          label="Ver todos los repositorios"
          url={openSource.profileUrl}
        />
      </div>
    </section>
  )
}
