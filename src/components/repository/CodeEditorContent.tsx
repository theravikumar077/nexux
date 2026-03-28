'use client'

import { useState } from 'react'
import { Save, Loader2, CheckCircle2 } from 'lucide-react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'

export function CodeEditorContent({
    initialContent,
    isOwner,
    storagePath,
    fileName
}: {
    initialContent: string,
    isOwner: boolean,
    storagePath: string,
    fileName: string
}) {
    const [content, setContent] = useState(initialContent)
    const [saving, setSaving] = useState(false)
    const [saved, setSaved] = useState(false)
    const supabase = createClient()
    const router = useRouter()

    const handleSave = async () => {
        if (!isOwner) return
        setSaving(true)
        setSaved(false)
        try {
            const blob = new Blob([content], { type: 'text/plain' })
            const file = new File([blob], fileName, { type: 'text/plain' })

            const { error } = await supabase.storage
                .from('repositories')
                .upload(storagePath, file, { upsert: true })

            if (error) throw error
            setSaved(true)
            setTimeout(() => setSaved(false), 3000)
            router.refresh()
        } catch (err) {
            console.error('Failed to save file:', err)
            alert('Failed to save file')
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="flex flex-col h-full min-h-[500px]">
            {isOwner && (
                <div className="flex justify-end mb-3">
                    <button
                        onClick={handleSave}
                        disabled={saving || content === initialContent}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {saving ? <Loader2 size={16} className="animate-spin" /> : saved ? <CheckCircle2 size={16} /> : <Save size={16} />}
                        {saved ? 'Saved' : 'Save Changes'}
                    </button>
                </div>
            )}

            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                readOnly={!isOwner}
                className="flex-1 w-full p-4 bg-zinc-950/50 border border-white/5 rounded-xl font-mono text-sm leading-relaxed text-zinc-300 resize-y focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all min-h-[500px]"
                spellCheck={false}
            />
        </div>
    )
}
