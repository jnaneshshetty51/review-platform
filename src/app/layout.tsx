import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/shared/navbar"
import { Footer } from "@/components/shared/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Review First - Video-First Discovery Platform",
  description: "Discover trusted local businesses with authentic video reviews and exclusive rewards.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
        {/* <Toaster /> */}
      </body>
    </html>
  )
}
