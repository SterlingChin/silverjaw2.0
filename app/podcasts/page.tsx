import type { Metadata } from "next"
import { Footer } from "@/components/footer"
import { Nav } from "@/components/nav"
import { EntryList, EntrySection, PageHeader, newestFirst } from "@/components/entry-list"
import { podcasts, upcomingPodcasts } from "@/data/podcasts"

const title = "Podcasts"
const description =
  "Podcast and show appearances by Sterling Chin on agent-ready APIs, MCP, AI coworkers, and building developer tools."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/podcasts" },
  openGraph: {
    title: `${title} | Sterling Chin`,
    description,
    url: "https://sterlingchin.com/podcasts",
    type: "website",
    images: [{ url: "/images/home-studio.jpg", alt: "Sterling Chin's home studio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Sterling Chin`,
    description,
    images: ["/images/home-studio.jpg"],
  },
}

const episodes = newestFirst(podcasts)

export default function PodcastsPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className="pt-20 pb-10">
        <PageHeader kicker="Podcasts" title="Conversations about APIs, agents, and building.">
          <p>
            Shows I&apos;ve joined as a guest, newest first. We talk about making
            APIs work for AI agents, MCP, and what I&apos;ve learned shipping real
            tools.
          </p>
        </PageHeader>

        <EntrySection id="episodes" heading={`${episodes.length} episodes`}>
          {upcomingPodcasts.length > 0 ? (
            <ul className="mt-6 flex flex-col gap-3">
              {upcomingPodcasts.map((item) => (
                <li
                  key={item.show}
                  className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-dashed border-border px-4 py-4"
                >
                  <span className="rounded-full bg-sage-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]">
                    Coming soon
                  </span>
                  <span className="font-semibold">{item.show}</span>
                  <span className="text-sm text-muted-foreground">{item.note}</span>
                </li>
              ))}
            </ul>
          ) : null}
          <EntryList
            entries={episodes.map((episode) => ({
              title: episode.title,
              url: episode.url,
              kicker: [episode.show, episode.episode].filter(Boolean).join(" · "),
              meta: [episode.note],
              date: episode.date,
              links: episode.links,
            }))}
          />
        </EntrySection>
      </main>
      <Footer />
    </>
  )
}
