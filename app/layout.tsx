import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Subscription Churn Alerter — Predict Cancellations Before They Happen',
  description: 'Analyzes user behavior to predict churn risk and triggers retention campaigns automatically. Built for SaaS founders and subscription businesses.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0784d881-e6af-4c2e-a0af-4e64010b58ef"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
