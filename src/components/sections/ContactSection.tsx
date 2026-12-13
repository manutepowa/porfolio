import type { Contact, Identity } from "../../types/portfolio"
import { ExternalLink } from "../ui/ExternalLink"

type ContactSectionProps = {
  contact: Contact
  identity: Identity
}

export function ContactSection({ contact, identity }: ContactSectionProps) {
  const emailLink = contact.links.find((link) => link.url.startsWith("mailto:"))
  const secondaryLinks = contact.links.filter(
    (link) => !link.url.startsWith("mailto:"),
  )
  const emailAddress = emailLink?.url.replace("mailto:", "")

  return (
    <footer
      className="border-t border-ink/10 pt-12 pb-16 font-mono text-sm leading-normal"
      id="contacto"
    >
      <p className="text-ink-dim">
        <b className="text-accent">&gt;</b>{" "}
        {identity.nickname}@{identity.location.city.toLowerCase()}:~${" "}
        <strong className="font-medium text-ink">mail</strong>
      </p>
      <h2 className="my-4 text-2xl leading-normal font-semibold tracking-[-0.02em] text-ink md:text-3xl md:leading-normal">
        {contact.title}
      </h2>
      <p className="max-w-2xl font-sans text-base leading-7 text-pretty text-ink-dim">
        {contact.description}
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-6">
        {emailLink ? (
          <a
            className="inline-flex min-h-12 min-w-0 max-w-full items-center gap-3 bg-accent px-4 font-semibold wrap-anywhere text-bg hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            href={emailLink.url}
          >
            {emailAddress} <span aria-hidden="true">↗</span>
          </a>
        ) : null}
        {secondaryLinks.map((link) => (
          <ExternalLink key={link.label} {...link} />
        ))}
        <a
          className="inline-flex min-h-12 items-center gap-3 text-ink-dim hover:text-accent-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:ml-auto"
          href="#inicio"
        >
          Volver al inicio <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
