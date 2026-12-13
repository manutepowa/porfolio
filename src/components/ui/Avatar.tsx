import type { Identity } from "../../types/portfolio"

export function Avatar({ identity }: { identity: Identity }) {
  const alt = `Retrato de ${identity.name}`

  return identity.avatar ? (
    <img alt={alt} className="w-full" src={identity.avatar} width="128" height="128" />
  ) : (
    <div
      aria-label={alt}
      className="grid aspect-square place-items-center font-pixel text-5xl text-accent"
      role="img"
    >
      {identity.logo}
    </div>
  )
}
