import "./globals.css"

import type { Metadata } from "next"

import { cn } from "cn"
import { Inter } from "next/font/google"

import { DevTools } from "@/components/dev-tools"
import { Header } from "@/components/header"
import { Providers } from "@/components/providers"
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "Stall Stygian",
  description: "A drafting tool for the Stall Stygian tournament"
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "dark h-full font-sans antialiased",
        "font-sans",
        inter.variable
      )}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <Providers>
          <Header />
          {children}
          <Toaster />
        </Providers>
        <DevTools />
      </body>
    </html>
  )
}
