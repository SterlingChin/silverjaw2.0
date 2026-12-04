// data/talks.ts

export type TalkResource = {
  label: string
  url: string | null
  icon: string
}

export type Talk = {
  slug: string
  title: string
  event: string
  date: string
  location: string
  description?: string
  status: "upcoming" | "past"
  links: {
    feedback: string | null
    repo: { label: string; url: string } | null
  }
  resources: TalkResource[]
}

export const talks: Talk[] = [
  {
    slug: "mcp-dev-summit",
    title:
      "Building MARVIN: What Teaching a Non-Technical Marketer to Use MCP Taught Me About AI Adoption",
    event: "MCP Dev Summit North America 2026",
    date: "April 2, 2026",
    location: "New York",
    status: "past",
    links: {
      feedback: "https://sfeedback.com/bB4JAV",
      repo: {
        label: "MARVIN Template on GitHub",
        url: "https://github.com/SterlingChin/marvin-template",
      },
    },
    resources: [
      { label: "Slides", url: null, icon: "📄" },
      { label: "Video", url: null, icon: "🎥" },
      { label: "Blog", url: null, icon: "📝" },
    ],
  },
]

export function getTalkBySlug(slug: string): Talk | undefined {
  return talks.find((t) => t.slug === slug)
}

// Every talk, meetup, and video series appearance, rendered on /talks.
// `talks` above holds the dedicated landing pages (e.g. /mcp-dev-summit).

export type TalkKind = "video" | "conference" | "meetup" | "series"

export type TalkAppearance = {
  title: string
  event: string
  kind: TalkKind
  url: string
  // ISO date ("2025-11-18") or month ("2025-05"). Omitted when unknown.
  date?: string
  location?: string
  role?: string
  // Internal page with slides, links, and feedback for this talk.
  landingPage?: string
}

export const talkKinds: { kind: TalkKind; heading: string; description: string }[] = [
  {
    kind: "video",
    heading: "Watch a talk",
    description: "Recorded talks you can watch on YouTube.",
  },
  {
    kind: "conference",
    heading: "Conference talks",
    description: "Sessions and keynotes. These weren't recorded publicly, so each links to its event page.",
  },
  {
    kind: "meetup",
    heading: "Meetups and panels",
    description: "Demos, panels, and community nights.",
  },
  {
    kind: "series",
    heading: "Video series",
    description: "Shows I've advised on.",
  },
]

export const talkAppearances: TalkAppearance[] = [
  // Talks with video
  {
    title: "Human-first leadership, AI-powered",
    event: "LeadDev LDX3 London 2025",
    kind: "video",
    url: "https://www.youtube.com/watch?v=T_nzmPmJneY",
  },
  {
    title: "You Can't Do AI Without APIs",
    event: "Shift Conference",
    kind: "video",
    url: "https://www.youtube.com/watch?v=YsZ-6mZRbeE",
  },
  {
    title: "Agents are writing all of your API code. Do you know why it chose what it did?",
    event: "APIsec University",
    kind: "video",
    url: "https://www.youtube.com/watch?v=JQD8jbsnXsE",
  },
  {
    title: "The #1 Mistake Killing MCP Adoption Inside Your Company",
    event: "Agentic AI Foundation",
    kind: "video",
    url: "https://www.youtube.com/watch?v=g1zZXm_6Bx8",
  },
  {
    title: "Building and test MCP in Postman",
    event: "Alpic",
    kind: "video",
    url: "https://www.youtube.com/watch?v=v8Ot0CDUNGw",
  },

  // Conference talks
  {
    title:
      "Building MARVIN: What Teaching a Non-Technical Marketer to Use MCP Taught Me About AI Adoption",
    event: "MCP Dev Summit North America 2026",
    kind: "conference",
    date: "2026-04-02",
    location: "New York",
    url: "https://mcpdevsummitna26.sched.com/event/2Hbhq/building-marvin-what-teaching-a-non-technical-marketer-to-use-mcp-taught-me-about-ai-adoption-sterling-chin-postman",
    landingPage: "/mcp-dev-summit",
  },
  {
    title: "Building Agentic Workflows with MCP (AI Engineering that Delivers)",
    event: "QCon San Francisco 2025",
    kind: "conference",
    date: "2025-11-18",
    location: "San Francisco",
    url: "https://qconsf.com/presentation/nov2025/building-agentic-workflows-mcp-ai-engineering-delivers",
  },
  {
    title: "Building Agentic Workflows with MCP (AI Engineering that Delivers)",
    event: "ODSC AI West 2025",
    kind: "conference",
    date: "2025-10-29",
    location: "Burlingame",
    url: "https://odsc.ai/speakers-portfolio/building-agentic-workflows-with-mcp-ai-engineering-that-delivers/",
  },
  {
    title: "Building Agentic Workflows: A Practical Guide to Agents and MCP",
    event: "API World 2025",
    kind: "conference",
    date: "2025-09-05",
    location: "Santa Clara",
    url: "https://apiworldcloudxdataweek2025.sched.com/event/26xOA/open-session-api-building-agentic-workflows-a-practical-guide-to-agents-and-mcp",
  },
  {
    title: "Building Agentic Workflows: A Practical Guide to Agents and MCP",
    event: "POST/CON 25",
    kind: "conference",
    date: "2025-06-04",
    location: "Los Angeles",
    url: "https://postcon.postman.com/2025/session/3022529/building-agentic-workflows-a-practical-guide-to-agents-and-mcp",
  },
  {
    title:
      "Composable API Ecosystems and the Model Context Protocol: Unlocking AI-Native Innovation",
    event: "POST/CON 25",
    kind: "conference",
    date: "2025-06-04",
    location: "Los Angeles",
    url: "https://postcon.postman.com/2025/session/3022528/composable-api-ecosystems-and-the-model-context-protocol-unlocking-ai-native-innovation",
  },
  {
    title: "You Can't Do AI without Quality APIs",
    event: "MLcon London 2025",
    kind: "conference",
    date: "2025-05",
    location: "London",
    role: "Keynote",
    url: "https://data-conference-database.com/editions/mlcon-2025-london",
  },
  {
    title: "You Can't Do AI Without APIs: A Practical Playbook for the AI Revolution",
    event: "QCon San Francisco 2024",
    kind: "conference",
    date: "2024-11-20",
    location: "San Francisco",
    url: "https://qconsf.com/presentation/nov2024/you-cant-do-ai-without-apis-practical-playbook-ai-revolution",
  },

  // Meetups and panels
  {
    title: "Managing APIs using Postman's Agent Mode",
    event: "Agents & APIs SF",
    kind: "meetup",
    date: "2026-01-29",
    location: "San Francisco",
    url: "https://luma.com/623d952l",
  },
  {
    title: "MCP After Hours: AI Developer Tools Showcase",
    event: "MCP After Hours",
    kind: "meetup",
    date: "2025-11-13",
    location: "San Francisco",
    role: "Panelist",
    url: "https://luma.com/vntoj8td",
  },
  {
    title: "Agents & APIs Virtual Meetup, with Gbadebo Bello and Danny Dainton",
    event: "Agents & APIs",
    kind: "meetup",
    date: "2025-11-10",
    location: "Virtual",
    url: "https://luma.com/rbcvf43n",
  },
  {
    title: "Demo: Postman Agent Mode for API collections and MCP servers",
    event: "Agents & APIs SF",
    kind: "meetup",
    date: "2025-10-20",
    location: "San Francisco",
    url: "https://luma.com/i8jj7jgv",
  },

  // Video series
  {
    title: "Personal Software",
    event: "CodeTV Web Dev Challenge, S2.E8",
    kind: "series",
    date: "2025-09-09",
    role: "Advisor",
    url: "https://codetv.dev/series/web-dev-challenge/s2/e8-personal-software",
  },
  {
    title: "Build a custom API and an app to consume it",
    event: "CodeTV Web Dev Challenge, S2.E1",
    kind: "series",
    date: "2025-04-15",
    role: "Advisor",
    url: "https://codetv.dev/series/web-dev-challenge/s2/e1-build-a-custom-api-postman",
  },
]
