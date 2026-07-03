import type { MetadataRoute } from "next"

const BASE_URL = "https://x-components.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: "2026-07-03", changeFrequency: "weekly", priority: 1.0 },
    {
      url: `${BASE_URL}/components`,
      lastModified: "2026-07-03",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/react-basics`,
      lastModified: "2026-07-03",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/custom-hooks`,
      lastModified: "2026-07-03",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/animations`,
      lastModified: "2026-07-03",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/roadmap`,
      lastModified: "2026-07-03",
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ]

  return staticPages
}
