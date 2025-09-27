import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "HiddenGems - Football Scouting Platform",
  description: "Discover exceptional football talent across Africa. Connect players, scouts, clubs, and sponsors in one trusted platform.",
  keywords: "football, soccer, scouting, talent, Africa, players, scouts, clubs, sponsors",
  authors: [{ name: "HiddenGems Team" }],
  viewport: "width=device-width, initial-scale=1",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link 
          rel="preconnect" 
          href="https://fonts.gstatic.com" 
          crossOrigin="anonymous" 
        />
      </head>
      <body className="min-h-screen bg-background font-inter antialiased">
        {children}
      </body>
    </html>
  )
}
