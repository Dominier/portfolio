import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Timothy Le — Software Engineer',
  description: 'Software engineer focused on backend systems and artificial intelligence. Explore my work and experience.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
