// data/writing.ts
// Dates are ISO strings ("2026-04-14"); LinkedIn shows no dates, so those entries omit one.

export type WritingSource = {
  id: string
  name: string
  description: string
  url?: string
}

export type WritingPost = {
  title: string
  url: string
  date?: string
  source: WritingSource["id"]
  featured?: boolean
}

export const writingSources: WritingSource[] = [
  {
    id: "substack",
    name: "Personal Substack",
    description: "Essays on AI, agents, and how we build with them.",
    url: "https://sterlingchin.substack.com",
  },
  {
    id: "inngest",
    name: "Inngest blog",
    description: "Agent experience and durable workflows at Inngest.",
    url: "https://www.inngest.com/blog",
  },
  {
    id: "postman-devrel",
    name: "Postman DevRel Substack",
    description: "Co-bylined posts from the Postman Developer Relations team.",
    url: "https://postmandeveloperrelations.substack.com",
  },
  {
    id: "postman",
    name: "Postman blog",
    description: "Launch posts for Postman Flows, GraphQL, gRPC, and WebSockets.",
    url: "https://blog.postman.com",
  },
  {
    id: "linkedin",
    name: "LinkedIn articles",
    description: "Articles published only on LinkedIn.",
  },
]

export const writing: WritingPost[] = [
  // Inngest blog
  {
    title: "Inngest, meet your coding agent",
    url: "https://www.inngest.com/blog/inngest-ai-dev-tools",
    date: "2026-06-03",
    source: "inngest",
  },
  {
    title: "After the Agent Signs In",
    url: "https://www.inngest.com/blog/after-the-agent-signs-in",
    date: "2026-04-21",
    source: "inngest",
  },

  // Postman blog
  {
    title: "Adventures with Postman Flows",
    url: "https://blog.postman.com/adventures-with-postman-flows/",
    date: "2023-03-22",
    source: "postman",
  },
  {
    title: "Postman Flows is now more powerful and user-friendly",
    url: "https://blog.postman.com/postman-flows-is-now-more-powerful-and-user-friendly/",
    date: "2023-03-02",
    source: "postman",
  },
  {
    title: "Announcing Postman's new GraphQL client",
    url: "https://blog.postman.com/announcing-postmans-new-graphql-client/",
    date: "2023-02-23",
    source: "postman",
    featured: true,
  },
  {
    title: "Announcing Postman Flows early access",
    url: "https://blog.postman.com/announcing-postman-flows-early-access/",
    date: "2022-11-17",
    source: "postman",
    featured: true,
  },
  {
    title: "Postman v10 and gRPC: what you can do",
    url: "https://blog.postman.com/postman-v10-and-grpc-what-you-can-do/",
    date: "2022-09-15",
    source: "postman",
    featured: true,
  },
  {
    title: "Latest advancements to Postman's gRPC support",
    url: "https://blog.postman.com/latest-advancements-to-postmans-grpc-support/",
    date: "2022-07-07",
    source: "postman",
  },
  {
    title: "It's a Happy Birthday: Postman WebSocket Support Turns 1",
    url: "https://blog.postman.com/postman-websocket-support-turns-1/",
    date: "2022-06-09",
    source: "postman",
  },

  // Postman DevRel Substack (co-bylined)
  {
    title: "Expo Dropped an Unreleased Product at Our Meetup",
    url: "https://postmandeveloperrelations.substack.com/p/expo-dropped-an-unreleased-product",
    date: "2026-02-27",
    source: "postman-devrel",
  },
  {
    title: "MCP Apps Are Here, and Postman Already Supports Them",
    url: "https://postmandeveloperrelations.substack.com/p/mcp-apps-are-here-and-postman-already",
    date: "2026-02-04",
    source: "postman-devrel",
  },
  {
    title: "How to Use Postman's MCP Server in Cursor",
    url: "https://postmandeveloperrelations.substack.com/p/how-to-use-postmans-mcp-server-in",
    date: "2026-02-03",
    source: "postman-devrel",
  },

  // Personal Substack
  {
    title: "The Future Is Agent Experience. That's Why I Joined Inngest.",
    url: "https://sterlingchin.substack.com/p/the-future-is-agent-experience-thats",
    date: "2026-04-14",
    source: "substack",
    featured: true,
  },
  {
    title: "Wide vs. Deep: When to Reach for Claude Code and When to Reach for Codex",
    url: "https://sterlingchin.substack.com/p/wide-vs-deep-when-to-reach-for-claude",
    date: "2026-02-22",
    source: "substack",
    featured: true,
  },
  {
    title: "Functional AGI is Already Here and I Accidentally Built One Over Winter Break",
    url: "https://sterlingchin.substack.com/p/functional-agi-is-already-here-and",
    date: "2026-01-23",
    source: "substack",
    featured: true,
  },
  {
    title: "From Horse Manure to Powerful AI: Why We're Bad at Predicting the Future",
    url: "https://sterlingchin.substack.com/p/from-horse-manure-to-powerful-ai",
    date: "2026-01-20",
    source: "substack",
  },
  {
    title: "You're Vibe Coding Wrong (And It's Not Your Fault)",
    url: "https://sterlingchin.substack.com/p/youre-vibe-coding-wrong-and-its-not",
    date: "2025-10-15",
    source: "substack",
    featured: true,
  },
  {
    title: "AI Passes the Turing Test, But It's Not Conscious",
    url: "https://sterlingchin.substack.com/p/ai-passes-the-turing-test-but-its",
    date: "2025-09-02",
    source: "substack",
  },
  {
    title: "Navigating the Nexus: AI, Copyright, and Fan Art and Remix Culture",
    url: "https://sterlingchin.substack.com/p/navigating-the-nexus-ai-copyright",
    date: "2024-02-23",
    source: "substack",
  },
  {
    title: "Proper Prompting Frameworks",
    url: "https://sterlingchin.substack.com/p/proper-prompting-frameworks-the-key",
    date: "2024-01-11",
    source: "substack",
  },
  {
    title: "Mastering Prompt Engineering",
    url: "https://sterlingchin.substack.com/p/mastering-prompt-engineering",
    date: "2024-01-04",
    source: "substack",
  },
  {
    title: "AI Productivity Tools: Postman Flows and Airtable",
    url: "https://sterlingchin.substack.com/p/ai-productivity-tools-series-streamlining",
    date: "2023-12-20",
    source: "substack",
  },
  {
    title: "The Evolving Role of AI Leadership",
    url: "https://sterlingchin.substack.com/p/the-evolving-role-of-ai-leadership",
    date: "2023-12-17",
    source: "substack",
  },
  {
    title: "What is AI and Machine Learning? A non-technical beginners guide.",
    url: "https://sterlingchin.substack.com/p/what-is-ai-and-machine-learning-a",
    date: "2023-12-08",
    source: "substack",
  },
  {
    title: "AI Productivity Tools: Whisper and Claude.ai",
    url: "https://sterlingchin.substack.com/p/ai-productivity-tools-series-how",
    date: "2023-12-08",
    source: "substack",
  },
  {
    title: "The Changing Face of Expertise with the Rise of AI",
    url: "https://sterlingchin.substack.com/p/the-changing-face-of-expertise-with-ai",
    date: "2023-12-02",
    source: "substack",
  },

  // LinkedIn-only articles
  {
    title: "To boldly research...",
    url: "https://www.linkedin.com/pulse/boldly-research-sterling-chin-hitie/",
    source: "linkedin",
  },
  {
    title: "AI/ML Ops: Bridging the Gap Between Innovation and Implementation",
    url: "https://www.linkedin.com/pulse/aiml-ops-bridging-gap-between-innovation-sterling-chin-nurye/",
    source: "linkedin",
  },
]
