import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { Nav } from "@/components/nav"
import {
  EntryList,
  EntrySection,
  JumpLinks,
  PageHeader,
  formatDate,
  newestFirst,
} from "@/components/entry-list"
import { writing, writingSources } from "@/data/writing"

const title = "Writing"
const description =
  "Essays and posts by Sterling Chin on AI agents, agent experience, APIs, and developer tools, from his Substack, the Inngest blog, and the Postman blog."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/writing" },
  openGraph: {
    title: `${title} | Sterling Chin`,
    description,
    url: "https://sterlingchin.com/writing",
    type: "website",
    images: [{ url: "/images/sterling-primary.jpg", alt: "Sterling Chin" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Sterling Chin`,
    description,
    images: ["/images/sterling-primary.jpg"],
  },
}

const sourceName = Object.fromEntries(writingSources.map((s) => [s.id, s.name]))
const featured = newestFirst(writing.filter((post) => post.featured))
const sections = writingSources
  .map((source) => ({
    ...source,
    posts: newestFirst(writing.filter((post) => post.source === source.id)),
  }))
  .filter((section) => section.posts.length > 0)

export default function WritingPage() {
  return (
    <>
      <Nav />
      <main id="main-content" className="pt-20 pb-10">
        <PageHeader kicker="Writing" title="Notes from building with agents.">
          <p>
            Essays on agent experience, APIs, and how AI is changing the way we
            build, plus launch posts from my time on the Postman product team.
          </p>
        </PageHeader>

        <section aria-labelledby="featured-heading" className="site-container py-10">
          <h2 id="featured-heading" className="section-kicker">Start here</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((post) => (
              <li key={post.url}>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-[1.5rem] border border-border bg-card p-6 transition-colors hover:border-primary"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    {sourceName[post.source]}
                  </span>
                  <span className="display-heading mt-3 text-xl leading-snug transition-colors group-hover:text-primary">
                    {post.title}
                  </span>
                  <span className="mt-auto flex items-center justify-between pt-6 text-sm text-muted-foreground">
                    {post.date ? <time dateTime={post.date}>{formatDate(post.date)}</time> : <span />}
                    <ArrowUpRight aria-hidden="true" className="size-5 text-primary" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="pt-6">
          <JumpLinks
            items={sections.map((s) => ({ id: s.id, label: s.name, count: s.posts.length }))}
          />
        </div>

        {sections.map((section) => (
          <EntrySection
            key={section.id}
            id={section.id}
            heading={section.name}
            description={
              <>
                {section.description}
                {section.url ? (
                  <>
                    {" "}
                    <a
                      href={section.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      Visit
                    </a>
                  </>
                ) : null}
              </>
            }
          >
            <EntryList
              entries={section.posts.map((post) => ({
                title: post.title,
                url: post.url,
                date: post.date,
              }))}
            />
          </EntrySection>
        ))}
      </main>
      <Footer />
    </>
  )
}
