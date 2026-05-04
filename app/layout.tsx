import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LaunchTime — Optimize Your Product Hunt Launch',
  description: 'Analyze Product Hunt data to find the perfect launch date, time, and strategy for maximum visibility and upvotes.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9f17e53b-af34-4cb9-810c-414749b14686"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
