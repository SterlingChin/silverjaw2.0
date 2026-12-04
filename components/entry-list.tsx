import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const months = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
]

// "2026-06-03" -> "Jun 3, 2026"; "2025-05" -> "May 2025". Parsed by hand so
// the output never shifts with the server's time zone.
export function formatDate(iso: string) {
  const [year, month, day] = iso.split("-")
  const name = months[Number(month) - 1]
  return day ? `${name} ${Number(day)}, ${year}` : `${name} ${year}`
}

export function newestFirst<T extends { date?: string }>(items: T[]) {
  return [...items].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
}

export type EntryLink = {
  label: string
  url: string
}

export type Entry = {
  title: string
  url: string
  kicker?: string
  meta?: (string | undefined)[]
  date?: string
  links?: EntryLink[]
}

function isInternal(url: string) {
  return url.startsWith("/")
}

export function PageHeader({
  kicker,
  title,
  children,
}: {
  kicker: string
  title: string
  children: React.ReactNode
}) {
  return (
    <header className="site-container pb-6 pt-16 md:pt-20">
      <p className="section-kicker">{kicker}</p>
      <h1 className="display-heading mt-4 max-w-3xl text-[clamp(2.6rem,5vw,4.25rem)] leading-[1.08]">
        {title}
      </h1>
      <div className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        {children}
      </div>
    </header>
  )
}

export function EntrySection({
  id,
  heading,
  description,
  children,
}: {
  id: string
  heading: string
  description?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="site-container scroll-mt-24 py-10">
      <h2 id={`${id}-heading`} className="display-heading text-2xl leading-tight sm:text-3xl">
        {heading}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-muted-foreground">{description}</p>
      ) : null}
      {children}
    </section>
  )
}

// Rows follow the homepage "From the workbench" list. The title link stretches
// over the whole row; any extra links sit above it so they stay clickable.
export function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul className="mt-6 divide-y divide-border border-y border-border">
      {entries.map((entry) => {
        const meta = entry.meta?.filter(Boolean).join(" · ")
        const external = !isInternal(entry.url)
        return (
          <li
            key={`${entry.url}-${entry.title}`}
            className="group relative grid grid-cols-[1fr_auto] items-start gap-x-5 gap-y-2 rounded-xl px-3 py-6 transition-colors hover:bg-card sm:px-4"
          >
            <div className="min-w-0">
              {entry.kicker ? (
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  {entry.kicker}
                </p>
              ) : null}
              <h3 className="mt-1 text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
                <a
                  href={entry.url}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="after:absolute after:inset-0 after:rounded-xl after:content-['']"
                >
                  {entry.title}
                </a>
              </h3>
              {meta ? <p className="mt-1.5 text-sm text-muted-foreground">{meta}</p> : null}
              {entry.links?.length ? (
                <div className="relative z-10 mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  {entry.links.map((link) =>
                    isInternal(link.url) ? (
                      <Link key={link.url} href={link.url} className="text-link text-sm font-semibold">
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link inline-flex items-center gap-1 text-sm font-semibold"
                      >
                        {link.label}
                        <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </a>
                    )
                  )}
                </div>
              ) : null}
            </div>
            <div className="flex items-center gap-4 pt-0.5">
              {entry.date ? (
                <time dateTime={entry.date} className="whitespace-nowrap text-sm text-muted-foreground">
                  {formatDate(entry.date)}
                </time>
              ) : null}
              <ArrowUpRight aria-hidden="true" className="hidden size-5 text-primary sm:block" />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export function JumpLinks({ items }: { items: { id: string; label: string; count: number }[] }) {
  return (
    <nav aria-label="On this page" className="site-container">
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 py-2 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              {item.label}
              <span className="text-muted-foreground">{item.count}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
