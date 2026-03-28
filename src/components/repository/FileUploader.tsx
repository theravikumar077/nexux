'use client'

import { useState, useRef } from 'react'
import { FileUp, FolderUp, Loader2 } from 'lucide-react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'

export function FileUploader({ repoId, userId, inline = false }: { repoId: string, userId: string, inline?: boolean }) {
    const [uploading, setUploading] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const folderInputRef = useRef<HTMLInputElement>(null)
    const router = useRouter()
    const supabase = createClient()

    // To show simple UI progress
    const [progress, setProgress] = useState(0)

    const handleUpload = async (files: FileList | null) => {
        if (!files || files.length === 0) return

        setUploading(true)
        setProgress(0)

        try {
            const totalFiles = files.length
            let processed = 0

            for (let i = 0; i < files.length; i++) {
                const file = files[i]

                // Getting path (webkitRelativePath is populated for folder uploads)
                const filePath = file.webkitRelativePath || file.name

                // Format path for storage: {user_id}/{repo_id}/...path
                const storagePath = `${userId}/${repoId}/${filePath}`

                const { error: uploadError } = await supabase.storage
                    .from('repositories')
                    .upload(storagePath, file, { upsert: true })

                if (uploadError) {
                    console.error('Failed to upload', filePath, uploadError)
                    continue
                }

                // Upsert metadata into database
                const { error: dbError } = await supabase
                    .from('files')
                    .upsert({
                        repo_id: repoId,
                        file_path: filePath,
                        file_name: file.name,
                        file_size: file.size,
                        file_type: file.type || filePath.split('.').pop() || 'unknown',
                    }, {
                        onConflict: 'repo_id,file_path'
                    })

                if (dbError) {
                    console.error('Failed to save file metadata', dbError)
                }

                processed++
                setProgress(Math.round((processed / totalFiles) * 100))
            }

            router.refresh()
        } catch (error) {
            console.error("Upload error:", error)
            alert("An error occurred during upload. Please check console.")
        } finally {
            setUploading(false)
            setProgress(0)
            if (fileInputRef.current) fileInputRef.current.value = ''
            if (folderInputRef.current) folderInputRef.current.value = ''
        }
    }

    // Common UI styles
    const btnClass = inline
        ? "flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-medium transition-colors shadow-lg"
        : "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-sm font-medium transition-colors border border-white/5"

    return (
        <div className={`flex items-center gap-2 ${inline ? 'flex-col sm:flex-row' : ''}`}>
            <input
                type="file"
                multiple
                ref={fileInputRef}
                onChange={(e) => handleUpload(e.target.files)}
                className="hidden"
            />
            {/* react types don't natively have directory/webkitdirectory properties fully typed across all synthetic events, using rest cast */}
            <input
                type="file"
                {...{ webkitdirectory: "", directory: "" }}
                multiple
                ref={folderInputRef}
                onChange={(e) => handleUpload(e.target.files)}
                className="hidden"
            />

            {uploading ? (
                <div className="flex items-center gap-3 px-4 py-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl text-sm font-medium">
                    <Loader2 size={16} className="animate-spin" />
                    Uploading {progress}%
                </div>
            ) : (
                <>
                    <button onClick={() => fileInputRef.current?.click()} className={btnClass}>
                        <FileUp size={inline ? 18 : 14} />
                        Upload File
                    </button>
                    <button onClick={() => folderInputRef.current?.click()} className={btnClass}>
                        <FolderUp size={inline ? 18 : 14} />
                        Upload Folder
                    </button>
                </>
            )}
        </div>
    )
}
