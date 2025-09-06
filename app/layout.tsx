import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Source_Sans_3 } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Suspense } from "react"

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "700"],
})

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  weight: ["400", "600"],
})

export const metadata: Metadata = {
  title: "Menna Tattoo - Premium Tattoo Studio & Custom Art",
  description:
    "Professional tattoo studio offering custom tattoo designs, premium artistry, and exceptional service. Book your consultation today.",
  keywords: "tattoo, tattoo studio, custom tattoos, tattoo artist, body art, ink, tattoo design",
  authors: [{ name: "Menna Tattoo Studio" }],
  creator: "Menna Tattoo",
  publisher: "Menna Tattoo",
  openGraph: {
    title: "Menna Tattoo - Premium Tattoo Studio",
    description: "Professional tattoo studio offering custom tattoo designs and premium artistry.",
    type: "website",
    locale: "en_US",
    siteName: "Menna Tattoo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Menna Tattoo - Premium Tattoo Studio",
    description: "Professional tattoo studio offering custom tattoo designs and premium artistry.",
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${playfairDisplay.variable} ${sourceSans.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Navigation />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
