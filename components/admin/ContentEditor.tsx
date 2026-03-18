// components/admin/ContentEditor.tsx
'use client'

import React, { useState } from 'react'
import Button from '@/components/shared/Button'
import Toast from '@/components/shared/Toast'
import type { SiteContentMap } from '@/types'

interface ContentEditorProps {
  initialContent: SiteContentMap
}

const CONTENT_FIELDS: { key: string; label: string; type: 'input' | 'textarea' }[] = [
  { key: 'hero_title', label: 'Hero Title', type: 'input' },
  { key: 'hero_subtitle', label: 'Hero Subtitle', type: 'input' },
  { key: 'welcome_message', label: 'Welcome Message', type: 'textarea' },
  { key: 'about_title', label: 'About Page Title', type: 'input' },
  { key: 'about_body', label: 'About Page Body', type: 'textarea' },
  { key: 'service_times', label: 'Service Times', type: 'textarea' },
  { key: 'location_text', label: 'Location', type: 'textarea' },
  { key: 'contact_email', label: 'Contact Email', type: 'input' },
]

export default function ContentEditor({ initialContent }: ContentEditorProps): React.ReactElement {
  const [content, setContent] = useState<SiteContentMap>(initialContent)
  const [saving, setSaving] = useState<Record<string, boolean>>({})
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  async function saveField(key: string): Promise<void> {
    setSaving((prev) => ({ ...prev, [key]: true }))
    try {
      const res = await fetch(`/api/admin/content/${key}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value: content[key] }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setToast({ message: `"${key}" saved successfully`, type: 'success' })
    } catch (err) {
      setToast({ message: err instanceof Error ? err.message : 'Save failed', type: 'error' })
    } finally {
      setSaving((prev) => ({ ...prev, [key]: false }))
    }
  }

  return (
    <div className="space-y-6">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      {CONTENT_FIELDS.map((field) => (
        <div key={field.key} className="bg-white rounded-xl border border-stone-200 p-5">
          <label className="block text-sm font-medium text-stone-700 mb-2">{field.label}</label>
          {field.type === 'textarea' ? (
            <textarea
              value={content[field.key] ?? ''}
              onChange={(e) => setContent((prev) => ({ ...prev, [field.key]: e.target.value }))}
              rows={4}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-800 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 focus:outline-none resize-vertical text-sm"
            />
          ) : (
            <input
              type="text"
              value={content[field.key] ?? ''}
              onChange={(e) => setContent((prev) => ({ ...prev, [field.key]: e.target.value }))}
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-800 focus:border-amber-600 focus:ring-1 focus:ring-amber-600 focus:outline-none text-sm"
            />
          )}
          <div className="flex justify-end mt-3">
            <Button size="sm" onClick={() => saveField(field.key)} loading={saving[field.key] ?? false}>
              Save
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
