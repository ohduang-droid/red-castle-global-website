import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "RedCastle Global | AI Consulting & Product Engineering",
  description:
    "Singapore-based AI consulting and engineering partner. We design, build, and deploy AI software, LLM systems, and agent workflows for modern teams.",
  generator: "v0.app",
  keywords: [
    "AI consulting",
    "software engineering",
    "LLM systems",
    "agent workflows",
    "Singapore",
    "machine learning",
    "MLOps",
  ],
  authors: [{ name: "RedCastle Global" }],
  openGraph: {
    title: "RedCastle Global | AI Consulting & Product Engineering",
    description: "Build AI products that ship — not demos. Singapore-based AI consulting and engineering partner.",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
