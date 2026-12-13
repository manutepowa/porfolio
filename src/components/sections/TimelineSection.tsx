import type { TimelineEntry } from "../../types/portfolio"
import { SectionHeader } from "../ui/SectionHeader"
import { TimelineItem } from "../ui/TimelineItem"

type TimelineSectionProps = {
  experience: TimelineEntry[]
  education: TimelineEntry[]
}

export function TimelineSection({ experience, education }: TimelineSectionProps) {
  return (
    <>
      <section className="mb-16 md:mb-24" id="experiencia">
        <SectionHeader title="Experiencia" />
        {experience.map((entry) => (
          <TimelineItem entry={entry} key={entry.id} kind="experience" />
        ))}
      </section>

      <section className="mb-16 md:mb-24">
        <SectionHeader title="Formación" />
        {education.map((entry) => (
          <TimelineItem entry={entry} key={entry.id} kind="education" />
        ))}
      </section>
    </>
  )
}
