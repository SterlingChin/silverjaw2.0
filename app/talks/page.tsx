import type { Metadata } from "next"
import Image from "next/image"
import { Play } from "lucide-react"
import { Footer } from "@/components/footer"
import { Nav } from "@/components/nav"
import {
  EntryList,
  EntrySection,
  JumpLinks,
  PageHeader,
  newestFirst,
} from "@/components/entry-list"
import { talkAppearances, talkKinds } from "@/data/talks"

const title = "Talks"
const description =
  "Conference talks, keynotes, meetups, and recorded sessions by Sterling Chin on MCP, agentic workflows, and agent-ready APIs."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/talks" },
  openGraph: {
    title: `${title} | Sterling Chin`,
    description,
    url: "https://sterlingchin.com/talks",
    type: "website",
    images: [{ url: "/images/conference-crowd.jpg", alt: "Sterling Chin speaking at POST/CON" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Sterling Chin`,
    description,
    images: ["/images/conference-crowd.jpg"],
  },
}

function youtubeId(url: string) {
  return new URL(url).searchParams.get("v")
}

const sections = talkKinds
  .map((group) => {
    const items = talkAppearances.filter((talk) => talk.kind === group.kind)
    // Recorded talks have no dates yet, so they keep their listed order.
    return { ...group, items: group.kind === "video" ? items : newestFirst(items) }
  })
  .filter((section) => section.items.length > 0)

export default function TalksPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className="pt-20 pb-10">
        <PageHeader kicker="Talks" title="What I'm learning, shared out loud.">
          <p>
            Practical talks about MCP, agentic workflows, and making APIs work for
            AI agents. Want me at your event?{" "}
            <a
              href="https://www.linkedin.com/in/sterlingchin/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Invite me to speak
            </a>
            .
          </p>
        </PageHeader>

        <div className="pt-6">
          <JumpLinks
            items={sections.map((s) => ({ id: s.kind, label: s.heading, count: s.items.length }))}
          />
        </div>

        {sections.map((section) =>
          section.kind === "video" ? (
            <EntrySection
              key={section.kind}
              id={section.kind}
              heading={section.heading}
              description={section.description}
            >
              <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {section.items.map((talk) => {
                  const id = youtubeId(talk.url)
                  return (
                    <li key={talk.url}>
                      <a
                        href={talk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block"
                      >
                        <div className="relative aspect-video overflow-hidden rounded-[1.25rem] border border-border bg-card">
                          {id ? (
                            <Image
                              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                              alt=""
                              fill
                              unoptimized
                              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          ) : null}
                          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1.5 text-xs font-semibold text-foreground">
                            <Play aria-hidden="true" className="size-3.5 fill-current text-primary" />
                            Watch on YouTube
                          </span>
                        </div>
                        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                          {talk.event}
                        </p>
                        <h3 className="mt-1.5 text-lg font-semibold leading-snug transition-colors group-hover:text-primary">
                          {talk.title}
                        </h3>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </EntrySection>
          ) : (
            <EntrySection
              key={section.kind}
              id={section.kind}
              heading={section.heading}
              description={section.description}
            >
              <EntryList
                entries={section.items.map((talk) => ({
                  title: talk.title,
                  url: talk.url,
                  kicker: talk.event,
                  meta: [talk.role, talk.location],
                  date: talk.date,
                  links: talk.landingPage
                    ? [{ label: "Talk resources", url: talk.landingPage }]
                    : undefined,
                }))}
              />
            </EntrySection>
          )
        )}

      </main>
      <Footer />
    </>
  )
}
