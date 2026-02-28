import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Second Brain - 我的外脑',
  description: '搜索和管理你的所有记忆',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}