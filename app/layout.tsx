import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { CartProvider } from "@/hooks/use-cart"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import "./globals.css"

export const metadata: Metadata = {
  title: "مشاوينا - Mashawina Restaurant",
  description: "أفضل مطعم مشاوي في المدينة - Best Grilled Food Restaurant",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <CartProvider>
          <Navigation />
          <main>
            <Suspense fallback={null}>{children}</Suspense>
          </main>
          <Footer />
        </CartProvider>
        <Analytics />
      </body>
    </html>
  )
}
