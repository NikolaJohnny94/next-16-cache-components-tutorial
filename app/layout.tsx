import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
//Components
import { DeleteItemDialog } from '@/components/items/ui'
import { Footer, Navbar } from '@/components/layout'
import { Toaster } from '@/components/ui/sonner'

//Providers
import { ThemeProvider } from '@/providers/theme-provider'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Next.js 16 Cache Components & UI Patterns',
  description: 'Next.js 16 Cache Components & UI Patterns Tutorial',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
          <Footer />

          <Toaster />
          <DeleteItemDialog />
        </ThemeProvider>
      </body>
    </html>
  )
}
