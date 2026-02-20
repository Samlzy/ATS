import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Sidebar } from "@/components/layout/sidebar"
import { Header } from "@/components/layout/header"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "农业产品溯源系统",
  description: "Agricultural Traceability System",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <Sidebar />
        <div className="lg:pl-64">
          <Header />
          <main className="container mx-auto px-4 py-6 lg:px-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
