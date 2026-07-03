export interface AnimationEntry {
  id: string
  name: string
  description: string
  category: "Entrance" | "Scroll" | "Text"
  props: { name: string; type: string; default: string; description: string }[]
  usage: string

  examples: { title: string; description: string; code: string }[]
  useCases: string[]
  tips: { title: string; body: string }[]
  dependencies: string[]
}

export const animations: AnimationEntry[] = [
  {
    id: "fade-in",
    name: "FadeIn",
    description:
      "Scroll-triggered fade-in animation with configurable direction, duration, and delay. Uses framer-motion's whileInView for performant intersection-based triggering.",
    category: "Entrance",
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        default: "—",
        description: "Content to animate into view.",
      },
      {
        name: "direction",
        type: '"up" | "down" | "left" | "right" | "none"',
        default: '"up"',
        description: "Direction from which the element fades in.",
      },
      {
        name: "duration",
        type: "number",
        default: "0.4",
        description: "Animation duration in seconds.",
      },
      {
        name: "delay",
        type: "number",
        default: "0",
        description: "Stagger delay in seconds before the animation starts.",
      },
      {
        name: "className",
        type: "string",
        default: '""',
        description: "Additional CSS classes for the wrapper div.",
      },
    ],
    usage: `import { FadeIn } from "@/components/effects/fade-in"

export default function Section() {
  return (
    <FadeIn direction="up" duration={0.6}>
      <h2>This fades in on scroll</h2>
    </FadeIn>
  )
}`,
    examples: [
      {
        title: "Hero Section",
        description: "Fade in hero content from below with a slight delay for dramatic entry.",
        code: `<FadeIn direction="up" duration={0.7} delay={0.2}>
  <h1 className="text-4xl font-bold">Welcome</h1>
  <p className="mt-2 text-lg text-muted-foreground">
    Scroll down to explore
  </p>
  <Button className="mt-4">Get Started</Button>
</FadeIn>`,
      },
      {
        title: "Image Reveal",
        description:
          "Reveal images with a fade-in from the right as the user scrolls down a gallery.",
        code: `<div className="grid grid-cols-2 gap-4">
  {images.map((src) => (
    <FadeIn key={src} direction="right" duration={0.5}>
      <img src={src} alt="" className="rounded-lg" />
    </FadeIn>
  ))}
</div>`,
      },
      {
        title: "Sidebar Menu Items",
        description: "Stagger multiple FadeIn wrappers to create a cascading menu reveal.",
        code: `<nav>
  {items.map((item, i) => (
    <FadeIn key={item.href} direction="left" delay={i * 0.05}>
      <a href={item.href} className="block px-4 py-2 hover:bg-accent">
        {item.label}
      </a>
    </FadeIn>
  ))}
</nav>`,
      },
    ],
    useCases: [
      "Reveal content sections as the user scrolls (about, features, testimonials)",
      "Animate list items or grid cards with staggered entry",
      "Directional reveals for images, icons, or call-to-action buttons",
      "Page section transitions without a full-page loader",
    ],
    tips: [
      {
        title: "Keep durations short",
        body: "0.3–0.6s is the sweet spot. Longer durations feel sluggish; shorter ones are jarring.",
      },
      {
        title: "Use direction intentionally",
        body: "'up' works for most content. Use 'left'/'right' for sidebars or slide-in panels, 'none' for pure fades.",
      },
      {
        title: "Combine with Stagger",
        body: "Nest multiple elements in individual FadeIn wrappers, then vary the delay prop to create a cascade.",
      },
    ],
    dependencies: ["framer-motion"],
  },
  {
    id: "parallax",
    name: "Parallax",
    description:
      "Creates a parallax scrolling effect on its children. The inner content moves at a different speed relative to the viewport scroll position.",
    category: "Scroll",
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        default: "—",
        description: "Content to apply the parallax effect to.",
      },
      {
        name: "speed",
        type: "number",
        default: "0.5",
        description:
          "Parallax intensity. Positive values move with scroll, negative values move opposite. Range 0–1 recommended.",
      },
      {
        name: "className",
        type: "string",
        default: '""',
        description: "Additional CSS classes for the outer wrapper.",
      },
    ],
    usage: `import { Parallax } from "@/components/effects/parallax"

export default function Section() {
  return (
    <Parallax speed={0.3}>
      <img src="/hero.jpg" alt="" className="h-96 w-full object-cover" />
    </Parallax>
  )
}`,
    examples: [
      {
        title: "Hero Background",
        description: "Apply a slow parallax to a hero background image for a premium feel.",
        code: `<section className="relative h-[600px] overflow-hidden">
  <Parallax speed={0.2} className="absolute inset-0">
    <img
      src="/hero-bg.jpg"
      alt=""
      className="h-[800px] w-full object-cover"
    />
  </Parallax>
  <div className="relative z-10 flex h-full items-center justify-center">
    <h1 className="text-5xl font-bold text-white">Explore</h1>
  </div>
</section>`,
      },
      {
        title: "Content Card Stack",
        description:
          "Stack multiple cards with different parallax speeds for a layered depth effect.",
        code: `<div className="space-y-24">
  <Parallax speed={0.3}>
    <Card className="p-8"><CardTitle>First Layer</CardTitle></Card>
  </Parallax>
  <Parallax speed={0.5}>
    <Card className="p-8"><CardTitle>Second Layer</CardTitle></Card>
  </Parallax>
  <Parallax speed={0.7}>
    <Card className="p-8"><CardTitle>Third Layer</CardTitle></Card>
  </Parallax>
</div>`,
      },
      {
        title: "Split Screen",
        description: "A split layout where the image side parallaxes while the text stays static.",
        code: `<div className="grid grid-cols-2">
  <Parallax speed={0.4} className="h-full">
    <img src="/product.jpg" alt="" className="h-[500px] w-full object-cover" />
  </Parallax>
  <div className="flex items-center p-12">
    <div>
      <h2 className="text-2xl font-bold">Product Story</h2>
      <p className="mt-2 text-muted-foreground">Description text...</p>
    </div>
  </div>
</div>`,
      },
    ],
    useCases: [
      "Hero section backgrounds that move subtly as the user scrolls",
      "Image galleries with depth and dimension",
      "Split-screen layouts where one side parallaxes",
      "Brand storytelling sections on marketing landing pages",
    ],
    tips: [
      {
        title: "Keep speed subtle",
        body: "0.2–0.4 is usually enough. Higher values can cause motion sickness and feel distracting.",
      },
      {
        title: "Wrap in overflow-hidden",
        body: "Always wrap Parallax in a container with overflow-hidden to avoid content spilling out of its bounds.",
      },
      {
        title: "Test on mobile",
        body: "Parallax can be janky on mobile devices. Consider disabling or reducing the speed on small screens via useMediaQuery.",
      },
    ],
    dependencies: ["framer-motion"],
  },
  {
    id: "stagger",
    name: "Stagger",
    description:
      "Animates each direct child element into view sequentially with a configurable stagger delay. Each child fades in from a specified direction.",
    category: "Entrance",
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        default: "—",
        description: "Multiple child elements to stagger-animate.",
      },
      {
        name: "staggerDelay",
        type: "number",
        default: "0.08",
        description: "Delay in seconds between each child's animation start.",
      },
      {
        name: "direction",
        type: '"up" | "down" | "left" | "right" | "none"',
        default: '"up"',
        description: "Direction from which each child fades in.",
      },
      {
        name: "className",
        type: "string",
        default: '""',
        description: "Additional CSS classes for the wrapper div.",
      },
    ],
    usage: `import { Stagger } from "@/components/effects/stagger"

export default function List() {
  return (
    <Stagger staggerDelay={0.1} direction="up">
      <div>Item 1</div>
      <div>Item 2</div>
      <div>Item 3</div>
    </Stagger>
  )
}`,
    examples: [
      {
        title: "Feature Grid",
        description:
          "A 3-column feature grid where each card fades in one after another from below.",
        code: `<Stagger staggerDelay={0.1} direction="up">
  <FeatureCard title="Fast" description="Lightning performance" />
  <FeatureCard title="Reliable" description="99.9% uptime" />
  <FeatureCard title="Secure" description="End-to-end encryption" />
  <FeatureCard title="Scalable" description="Handles millions of requests" />
  <FeatureCard title="Affordable" description="Pay only for what you use" />
  <FeatureCard title="Global" description="Deployed in 30 regions" />
</Stagger>`,
      },
      {
        title: "Timeline Items",
        description: "A vertical timeline where each entry slides in from the left sequentially.",
        code: `<Stagger staggerDelay={0.15} direction="left">
  <TimelineItem year="2023" title="Founded" description="Company started" />
  <TimelineItem year="2024" title="Series A" description="Raised $10M" />
  <TimelineItem year="2025" title="Launch" description="Product released" />
  <TimelineItem year="2026" title="Scale" description="1M users reached" />
</Stagger>`,
      },
      {
        title: "FAQ Accordion",
        description: "FAQ items that stagger in from the right for a polished help page.",
        code: `<Stagger staggerDelay={0.05} direction="right">
  <AccordionItem value="1">
    <AccordionTrigger>How do I start?</AccordionTrigger>
    <AccordionContent>Sign up and follow the guide.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="2">
    <AccordionTrigger>Is it free?</AccordionTrigger>
    <AccordionContent>We have a free tier.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="3">
    <AccordionTrigger>Can I cancel?</AccordionTrigger>
    <AccordionContent>Anytime, no questions asked.</AccordionContent>
  </AccordionItem>
</Stagger>`,
      },
    ],
    useCases: [
      "Feature grids, team member cards, or pricing tables",
      "Timeline or step-by-step progress displays",
      "FAQ lists or accordion sections",
      "Any list where sequential reveal improves visual polish",
    ],
    tips: [
      {
        title: "Tune staggerDelay by count",
        body: "For many items (>8), use a smaller delay (0.05–0.06). For few items (2–4), 0.1–0.15 feels more dramatic.",
      },
      {
        title: "Direction consistency",
        body: "Keep direction consistent within a single Stagger container. Mixing directions on children looks chaotic.",
      },
      {
        title: "Accessibility",
        body: "Stagger animations use reduced-motion-aware framer-motion by default. No extra work needed for prefers-reduced-motion.",
      },
    ],
    dependencies: ["framer-motion"],
  },
  {
    id: "typing-animation",
    name: "TypingAnimation",
    description:
      "A typewriter effect that cycles through an array of strings, typing and deleting each one sequentially. Includes a blinking cursor for a classic terminal feel.",
    category: "Text",
    props: [
      {
        name: "roles",
        type: "string[]",
        default: "—",
        description:
          "Array of strings to cycle through. Each string is typed character by character, paused, then deleted before the next appears.",
      },
    ],
    usage: `import { TypingAnimation } from "@/components/effects/typing-animation"

export default function Hero() {
  return (
    <h1>
      We build <TypingAnimation roles={["apps", "websites", "APIs"]} />
    </h1>
  )
}`,
    examples: [
      {
        title: "Hero Headline",
        description:
          "Dynamic hero headline that cycles through different roles or value propositions.",
        code: `<section className="py-20 text-center">
  <p className="text-lg text-muted-foreground">We build</p>
  <h2 className="text-5xl font-bold">
    <TypingAnimation
      roles={[
        "beautiful UIs",
        "fast APIs",
        "scalable systems",
        "great experiences",
      ]}
    />
  </h2>
  <Button className="mt-6">Get Started</Button>
</section>`,
      },
      {
        title: "Search Placeholder",
        description: "A search input placeholder that cycles through example queries.",
        code: `<div className="relative w-full max-w-md">
  <Search className="absolute left-3 top-3 size-4 text-muted-foreground" />
  <span className="absolute left-9 top-3 text-sm text-muted-foreground">
    Search for{" "}
    <TypingAnimation
      roles={["products", "articles", "users", "settings"]}
    />
  </span>
  <input className="w-full rounded-lg border px-4 py-2 pl-8" />
</div>`,
      },
      {
        title: "Terminal Simulation",
        description:
          "A fake terminal window that types out commands as if a developer is working live.",
        code: `<div className="rounded-lg border bg-black p-4 font-mono text-sm text-green-400">
  <div className="mb-1 flex items-center gap-2">
    <span className="size-2 rounded-full bg-red-500" />
    <span className="size-2 rounded-full bg-yellow-500" />
    <span className="size-2 rounded-full bg-green-500" />
  </div>
  <p>
    <span className="text-blue-400">user@dev</span>:~${" "}
    <TypingAnimation
      roles={[
        "npm run dev",
        "git push origin main",
        "docker compose up",
        "npx opencode",
      ]}
    />
  </p>
</div>`,
      },
    ],
    useCases: [
      "Hero headlines that communicate multiple value propositions",
      "Search input placeholders with rotating example queries",
      "Terminal or CLI simulations for product demos",
      "Animated bio sections on personal portfolio sites",
    ],
    tips: [
      {
        title: "Keep strings short",
        body: "Aim for 3–8 words per string. Long strings take too long to type and may lose viewer attention.",
      },
      {
        title: "Order strategically",
        body: "Put the most important role or message first, as some users may not wait for the full cycle.",
      },
      {
        title: "Use consistent length",
        body: "Strings of similar length feel smoother. Very short then very long strings create an uneven rhythm.",
      },
    ],
    dependencies: ["framer-motion"],
  },
]

export function getAnimationById(id: string) {
  return animations.find((a) => a.id === id)
}

export function getAnimationsByCategory() {
  const map: Record<string, AnimationEntry[]> = {}
  for (const item of animations) {
    if (!map[item.category]) map[item.category] = []
    map[item.category].push(item)
  }
  return map
}
