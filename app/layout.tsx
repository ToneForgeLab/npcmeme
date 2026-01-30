import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '$NPC - The Ultimate Meme Token',
  description: 'Join the NPC revolution on Solana!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
