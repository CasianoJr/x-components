import type { Metadata } from "next"

const SITE_NAME = "x-components"
const SITE_URL = "https://x-components.vercel.app"
const DEFAULT_OG_IMAGE = "/og-image.svg"

export function homeMetadata(): Metadata {
  return {
    title: `${SITE_NAME} — Production-Ready React Components`,
    description:
      "A collection of 175+ production-ready React components built with shadcn/ui, Radix Primitives, and Tailwind CSS. Accessible, customizable, and fully typed.",
    openGraph: {
      title: `${SITE_NAME} — Production-Ready React Components`,
      description:
        "A collection of 175+ production-ready React components built with shadcn/ui, Radix Primitives, and Tailwind CSS.",
      url: SITE_URL,
      siteName: SITE_NAME,
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE_NAME} — Production-Ready React Components`,
      description: "A collection of 175+ production-ready React components.",
      images: [DEFAULT_OG_IMAGE],
    },
  }
}

export function componentsPageMetadata(): Metadata {
  return {
    title: `Components — ${SITE_NAME}`,
    description:
      "Browse all 175+ UI components. Search by name, filter by category, view props, usage, and examples.",
    openGraph: {
      title: `Components — ${SITE_NAME}`,
      description:
        "Browse all 175+ UI components. Search by name, filter by category, view props, usage, and examples.",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    },
  }
}

export function componentMetadata(id: string, name: string): Metadata {
  return {
    title: `${name} — ${SITE_NAME}`,
    description: `Documentation for the ${name} React component: props, usage examples, use cases, and best practices.`,
    openGraph: {
      title: `${name} — ${SITE_NAME}`,
      description: `Documentation for the ${name} React component: props, usage examples, use cases, and best practices.`,
      type: "article",
      publishedTime: "2026-07-02",
      modifiedTime: "2026-07-02",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} — ${SITE_NAME}`,
      description: `Documentation for the ${name} React component: props, usage examples, use cases, and best practices.`,
      images: [DEFAULT_OG_IMAGE],
    },
    alternates: {
      canonical: `${SITE_URL}/components/${id}`,
    },
  }
}

export function reactBasicsDocMetadata(id: string, name: string): Metadata {
  return {
    title: `${name} — React API & Patterns — ${SITE_NAME}`,
    description: `Documentation for ${name}: signature, usage, interactive example, and best practices.`,
    alternates: {
      canonical: `${SITE_URL}/react-basics/hooks/${id}`,
    },
  }
}

export function reactBasicsPageMetadata(): Metadata {
  return {
    title: `React API & Patterns — ${SITE_NAME}`,
    description:
      "Documentation for every React built-in hook and API with interactive async simulations. Learn useState, useEffect, useRef, Suspense, and more.",
  }
}

export function customHooksPageMetadata(): Metadata {
  return {
    title: `Custom Hooks — ${SITE_NAME}`,
    description:
      "Browse all 29 custom React hooks for common patterns: clipboard, debounce, media queries, localStorage, pagination, and more.",
  }
}

export function customHooksDocMetadata(id: string, name: string): Metadata {
  return {
    title: `${name} — Custom Hooks — ${SITE_NAME}`,
    description: `Documentation for the ${name} custom hook: signature, parameters, return value, usage examples, and best practices.`,
    alternates: {
      canonical: `${SITE_URL}/custom-hooks/${id}`,
    },
  }
}

export function roadmapPageMetadata(): Metadata {
  return {
    title: `Frontend Roadmap — ${SITE_NAME}`,
    description:
      "An interactive frontend learning roadmap built with React Flow. 8 tiers from Internet basics to advanced topics. Track your progress.",
  }
}

export function animationsPageMetadata(): Metadata {
  return {
    title: `Animations & Effects — ${SITE_NAME}`,
    description:
      "Browse all scroll-triggered animation components: FadeIn, Parallax, Stagger, and TypingAnimation. Built with framer-motion.",
  }
}

export function animationDocMetadata(id: string, name: string): Metadata {
  return {
    title: `${name} — Animations & Effects — ${SITE_NAME}`,
    description: `Documentation for the ${name} animation component: props, usage examples, use cases, and best practices.`,
    alternates: {
      canonical: `${SITE_URL}/animations/${id}`,
    },
  }
}
