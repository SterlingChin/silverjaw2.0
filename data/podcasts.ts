// data/podcasts.ts
// Guest appearances. Add new episodes anywhere; the page sorts newest first.

export type PodcastLink = {
  label: string
  url: string
}

export type PodcastEpisode = {
  show: string
  episode?: string
  title: string
  date: string
  url: string
  note?: string
  links?: PodcastLink[]
}

export const podcasts: PodcastEpisode[] = [
  {
    show: "Software Defined Talk",
    episode: "Ep 597",
    title: "Our APIs Are Still Bad: Rethinking APIs for the Agent Era",
    date: "2026-11-06",
    url: "https://www.softwaredefinedtalk.com/597",
  },
  {
    show: "Overcommitted",
    episode: "Ep 62",
    title: "Agentic AI Development | Shipping Real Tools with Sterling Chin",
    date: "2026-06-02",
    url: "https://overcommitted.dev/62/",
    links: [
      { label: "Watch", url: "https://www.youtube.com/watch?v=ZX-J18RCJ14" },
      { label: "Spotify", url: "https://open.spotify.com/episode/1hg4ingLxqzCxGteFYDodg" },
    ],
  },
  {
    show: "Chain of Thought",
    episode: "S3 Ep 50",
    title: "I Built an AI Coworker That Runs 90% of My Day",
    date: "2026-03-04",
    url: "https://chainofthought.show/podcast/50-i-built-an-ai-coworker-that-runs-90-of-my-day/",
    links: [{ label: "Watch", url: "https://www.youtube.com/watch?v=gFT-g3_cabU" }],
  },
  {
    show: "ODSC's Ai X Podcast",
    title: "Agent-Ready APIs with Sterling Chin",
    date: "2025-12-17",
    url: "https://podcasts.apple.com/us/podcast/agent-ready-apis-with-sterling-chin/id1721516836?i=1000741747801",
    links: [{ label: "Watch", url: "https://www.youtube.com/watch?v=gMTWhcFIvHs" }],
  },
  {
    show: "Software Defined Talk",
    episode: "Ep 523",
    title: "Sterling Chin on APIs, AI, and Building MCP Servers",
    date: "2025-06-13",
    url: "https://www.softwaredefinedtalk.com/523",
    links: [{ label: "Watch", url: "https://www.youtube.com/watch?v=e9zuLgH6gZA" }],
  },
  {
    show: "Techstrong TV",
    title: "Advancing AI Agents with Postman's Sterling Chin",
    date: "2025-03-06",
    url: "https://techstrong.tv/videos/interviews/advancing-ai-agents-with-postmans-sterling-chin",
  },
  {
    show: "Techstrong Unplugged",
    episode: "EP46",
    title: "Building Careers Through Mentorship with Sterling Chin",
    date: "2025-01-15",
    url: "https://techstrong.tv/videos/techstrong-unplugged/building-careers-through-mentorship-with-sterling-chin-techstrong-unplugged-ep46",
  },
  {
    show: "Stack Overflow Podcast",
    title: "Robots building robots in a robotic factory",
    date: "2025-01-14",
    url: "https://stackoverflow.blog/2025/01/14/robots-building-robots-in-a-robotic-factory/",
    links: [{ label: "Watch", url: "https://www.youtube.com/watch?v=_JKGFgwDW3I" }],
  },
  {
    show: "Compressed.fm",
    episode: "Ep 179",
    title: "From Idea to Product: Postman Labs' Experimentation Process",
    date: "2024-06-18",
    url: "https://www.compressed.fm/episode/179",
    note: "Recorded live at POST/CON 24",
  },
]

// Recorded but not yet published. Shown without a link until there is one.
export const upcomingPodcasts: { show: string; note: string }[] = [
  {
    show: "Chain of Thought",
    note: "A second episode, recorded at MCPCon/AGNTCon.",
  },
]
