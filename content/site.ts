// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to change everything on the page.
// No numbers here are invented: the stats section is computed
// from the lists below (see components/Stats.tsx).
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Your Name", // ← your display name
  handle: "yourhandle", // ← your X username, without the @
  tagline: "Creator · Builder", // ← one short line under your name
  bio: "A hand-picked toolkit of AI tools, open-source projects and prompts I actually use.",
};

export const hero = {
  eyebrow: "The X Creator Toolkit",
  headline: ["Create more.", "Struggle less."],
  accentWord: "less.", // this word is rendered in coral
  description:
    "A curated library of AI tools, GitHub repos and copy-paste workflows for writing, researching and shipping content on X.",
  primaryCta: { label: "Explore the toolkit", href: "#resources" },
  secondaryCta: { label: "Unlock the library", href: "#unlock" },
};

export type Link = { title: string; description: string; href: string; tag?: string };

export const featured: Link[] = [
  {
    title: "Prompt engineering guide",
    description: "Anthropic's official guide to writing clearer, more reliable prompts.",
    href: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
    tag: "Guide",
  },
  {
    title: "OpenAI prompting guide",
    description: "Strategies and tactics for getting better results from GPT models.",
    href: "https://platform.openai.com/docs/guides/prompt-engineering",
    tag: "Guide",
  },
  {
    title: "X's recommendation algorithm",
    description: "The source code X published for how it ranks the For You timeline.",
    href: "https://github.com/twitter/the-algorithm",
    tag: "Source",
  },
  {
    title: "Google AI Studio",
    description: "Prototype with Gemini models in the browser, no setup required.",
    href: "https://aistudio.google.com",
    tag: "Playground",
  },
];

export const aiTools = [
  {
    name: "ChatGPT",
    maker: "OpenAI",
    use: "All-round drafting, brainstorming and data analysis.",
    href: "https://chatgpt.com",
  },
  {
    name: "Claude",
    maker: "Anthropic",
    use: "Long-form writing, careful editing and coding help.",
    href: "https://claude.ai",
  },
  {
    name: "Gemini",
    maker: "Google",
    use: "Multimodal research and tight Google Workspace integration.",
    href: "https://gemini.google.com",
  },
  {
    name: "Grok",
    maker: "xAI",
    use: "Conversational AI built into X, strong on live topics.",
    href: "https://grok.com",
  },
];

export const repos: Link[] = [
  {
    title: "twitter/the-algorithm",
    description: "Open-sourced recommendation algorithm behind the X timeline.",
    href: "https://github.com/twitter/the-algorithm",
    tag: "X",
  },
  {
    title: "danielmiessler/fabric",
    description: "A framework of reusable AI prompts ('patterns') for everyday tasks.",
    href: "https://github.com/danielmiessler/fabric",
    tag: "Prompts",
  },
  {
    title: "ollama/ollama",
    description: "Run open language models locally on your own machine.",
    href: "https://github.com/ollama/ollama",
    tag: "Local AI",
  },
  {
    title: "anthropics/anthropic-cookbook",
    description: "Practical notebooks and recipes for building with Claude.",
    href: "https://github.com/anthropics/anthropic-cookbook",
    tag: "Cookbook",
  },
  {
    title: "open-webui/open-webui",
    description: "A self-hosted chat interface that works with local and hosted models.",
    href: "https://github.com/open-webui/open-webui",
    tag: "Interface",
  },
  {
    title: "vercel/next.js",
    description: "The React framework this very page is built with.",
    href: "https://github.com/vercel/next.js",
    tag: "Web",
  },
];

export type Workflow = { title: string; goal: string; steps: string[]; prompt: string };

export const workflows: Workflow[] = [
  {
    title: "Turn one idea into a thread",
    goal: "Draft a structured thread from a rough idea.",
    steps: ["Paste your raw idea", "Run the prompt", "Edit the hook by hand", "Post"],
    prompt:
      "You are an editor for X posts. Turn the idea below into a thread of 6–8 posts. Post 1 is a hook under 200 characters with no hashtags. Each following post makes one point in plain language. End with a single clear takeaway. Idea:\n\n[PASTE IDEA]",
  },
  {
    title: "Research a topic in 10 minutes",
    goal: "Get an organised briefing before you write.",
    steps: ["Name the topic", "Ask for the briefing", "Verify claims at the sources", "Write"],
    prompt:
      "Give me a briefing on [TOPIC]: (1) a 3-sentence overview, (2) the 5 questions beginners ask most, (3) common misconceptions, (4) what is still debated. Mark anything you are unsure about so I can verify it.",
  },
  {
    title: "Rewrite in your own voice",
    goal: "Make AI drafts sound like you.",
    steps: ["Paste 3 posts you wrote", "Paste the draft", "Run the prompt", "Read aloud"],
    prompt:
      "Here are three posts I wrote: [POSTS]. Study my tone, sentence length and vocabulary. Rewrite the draft below so it sounds like me. Keep the facts unchanged and do not add claims. Draft:\n\n[DRAFT]",
  },
  {
    title: "Weekly content review",
    goal: "Learn from what you already posted.",
    steps: ["Export or copy your posts", "Paste with your own metrics", "Ask for patterns", "Plan next week"],
    prompt:
      "Below are my posts from the last week with the metrics I collected. Identify patterns in the best and worst performers, based only on this data. Suggest 5 post ideas for next week and say which pattern each one tests.\n\n[POSTS + METRICS]",
  },
];

// Extra links that only appear once the gate is unlocked.
export const library: { category: string; items: Link[] }[] = [
  {
    category: "Learn",
    items: [
      { title: "Claude documentation", description: "Guides and API reference for Claude.", href: "https://docs.anthropic.com" },
      { title: "OpenAI documentation", description: "Guides and API reference for GPT models.", href: "https://platform.openai.com/docs" },
      { title: "Gemini API docs", description: "Build with Google's Gemini models.", href: "https://ai.google.dev/gemini-api/docs" },
    ],
  },
  {
    category: "Build",
    items: [
      { title: "Vercel", description: "Deploy this site and others in minutes.", href: "https://vercel.com" },
      { title: "Tailwind CSS", description: "The utility-first CSS framework used here.", href: "https://tailwindcss.com" },
      { title: "Framer Motion", description: "The animation library used here.", href: "https://motion.dev" },
    ],
  },
  {
    category: "Create on X",
    items: [
      { title: "X Help Center", description: "Official documentation for the platform.", href: "https://help.x.com" },
      { title: "X Developer Platform", description: "APIs for building on X.", href: "https://developer.x.com" },
      { title: "Fabric patterns", description: "Browse ready-made AI prompt patterns.", href: "https://github.com/danielmiessler/fabric/tree/main/data/patterns" },
    ],
  },
];

export const gate = {
  title: "Unlock the full library",
  description:
    "Follow on X, then confirm below to open the complete resource library. It's free.",
};
