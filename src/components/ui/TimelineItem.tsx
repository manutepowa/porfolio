import type { TimelineEntry } from "../../types/portfolio"
import { ExternalLink } from "./ExternalLink"

type TimelineItemProps = {
  entry: TimelineEntry
  kind: "experience" | "education"
}

export function TimelineItem({ entry, kind }: TimelineItemProps) {
  const isExperience = kind === "experience"
  const organization = entry.organizationUrl ? (
    <ExternalLink
      className="font-[weight:inherit]! text-inherit! hover:text-accent-soft!"
      label={entry.organization}
      url={entry.organizationUrl}
    />
  ) : (
    entry.organization
  )

  return (
    <article
      className={`grid gap-2 md:grid-cols-[9rem_1fr] md:gap-6 ${
        isExperience
          ? "relative pb-8 pl-5 last:pb-0 before:absolute before:top-3 before:left-1 before:h-full before:border-l before:border-ink-faint last:before:hidden after:absolute after:top-2 after:left-0 after:size-2 after:bg-accent md:pl-0 md:before:left-36 md:after:left-35"
          : "border-t border-ink/10 py-7"
      }`}
    >
      <span
        className={`font-mono leading-normal text-accent ${isExperience ? "pt-1 text-xs" : "text-sm"}`}
      >
        {entry.period}
      </span>
      <div className="max-w-2xl text-base leading-7 text-pretty text-ink-dim">
        <h3 className="mb-2 text-lg leading-normal font-semibold text-ink">
          {isExperience ? organization : entry.role}
        </h3>
        <p>{isExperience ? entry.role : organization}</p>
        <details className="group">
          <summary className="flex min-h-10 w-fit cursor-pointer list-none items-center gap-2 font-mono text-sm leading-normal text-ink hover:text-accent-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="text-accent group-open:hidden">
              +
            </span>
            <span aria-hidden="true" className="hidden text-accent group-open:inline">
              −
            </span>
            {isExperience ? "Ver experiencia" : "Ver formación"}
          </summary>
          <p className="pb-3">{entry.description}</p>
          {entry.highlights?.length ? (
            <ul className="grid list-disc gap-2 pl-5 text-sm leading-6 marker:text-accent">
              {entry.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          ) : null}
        </details>
      </div>
    </article>
  )
}
