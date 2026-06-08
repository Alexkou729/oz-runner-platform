import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'OzRunner - 澳洲跑腿平台',
  description: '澳洲最靠谱的即时跑腿服务平台，用户下单、跑手接单、一站式管理',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-apple-bg antialiased text-apple-text">
        {children}
      </body>
    </html>
  )
}
