import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "x-components",
  url: "https://x-components.vercel.app",
  description:
    "A collection of production-ready React components, hooks, and utilities built with shadcn/ui, Radix Primitives, and Tailwind CSS.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://x-components.vercel.app/components?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
}

export const metadata: Metadata = {
  metadataBase: new URL("https://x-components.vercel.app"),
  title: {
    default: "x-components — Production-Ready React Components",
    template: "%s — x-components",
  },
  description:
    "A collection of 175+ production-ready React components built with shadcn/ui, Radix Primitives, and Tailwind CSS.",
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.svg",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    siteName: "x-components",
    locale: "en_US",
    type: "website",
  },
}

import { ThemeProvider } from "@/docs/theme-provider"
import { Navbar } from "@/docs/navbar"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
          />
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
