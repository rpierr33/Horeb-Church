// app/admin/content/page.tsx
import React from 'react'
import ContentEditor from '@/components/admin/ContentEditor'
import { getAllContent } from '@/services/content.service'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Site Content | HSDC Admin' }
export const dynamic = 'force-dynamic'

export default async function AdminContentPage(): Promise<React.ReactElement> {
  let content: Record<string, string> = {}
  try {
    content = await getAllContent()
  } catch {
    // fallback
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-stone-800 mb-6">Site Content</h1>
      <ContentEditor initialContent={content} />
    </div>
  )
}
