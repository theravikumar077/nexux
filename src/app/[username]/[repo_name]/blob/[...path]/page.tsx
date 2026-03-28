import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'
import { FolderGit2, ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'
import { CodeEditorContent } from '@/components/repository/CodeEditorContent'

interface PageProps {
    params: Promise<{
        username: string
        repo_name: string
        path: string[]
    }>
}

export default async function BlobPage({ params }: PageProps) {
    const resolvedParams = await params
    const { username, repo_name, path } = resolvedParams
    const filePath = path.join('/')

    // const supabase = await createClient()
    // const { data: { user } } = await supabase.auth.getUser()

    // Verify access
    /* const { data: profile } = await supabase
        .from('profiles')
        .select('id, username')
        .eq('username', username)
        .single()

    if (!profile) notFound()

    const { data: repo } = await supabase
        .from('repositories')
        .select('*')
        .eq('user_id', profile.id)
        .eq('name', repo_name)
        .single()

    if (!repo) notFound()
    */
    const user = { id: 'mock-123' }
    const profile = { id: 'mock-123', username: username }
    const repo = { id: 1, name: repo_name, user_id: profile.id }

    const isOwner = true

    // Fetch file metadata
    /* const { data: fileMeta } = await supabase
        .from('files')
        .select('*')
        .eq('repo_id', repo.id)
        .eq('file_path', filePath)
        .single()

    if (!fileMeta) notFound()
    */
    const fileMeta = {
        id: 1, repo_id: repo.id, file_path: filePath, file_name: path[path.length - 1], file_size: 1024, file_type: filePath.endsWith('.png') ? 'image/png' : 'text/plain'
    }

    // Download actual file content from storage
    const storagePath = `${profile.id}/${repo.id}/${filePath}`

    /* const { data: fileBlob, error: downloadError } = await supabase.storage
        .from('repositories')
        .download(storagePath)

    if (downloadError || !fileBlob) {
        return <div className="p-8 text-center text-red-400">Error loading file content.</div>
    }
    */
    const isImage = fileMeta.file_type?.toLowerCase().match(/(jpg|jpeg|png|gif|svg|webp)/)
    const content = '// Mocked file content\nconsole.log("Hello from ' + fileMeta.file_name + '!");'
    const publicUrl = ''

    /* if (isImage) {
        const { data } = supabase.storage.from('repositories').getPublicUrl(storagePath)
        publicUrl = data.publicUrl
    } else {
        content = await fileBlob.text()
    }
    */

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3 text-sm">
                    <Link
                        href={`/${username}/${repo_name}`}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors border border-white/5"
                    >
                        <ArrowLeft size={14} /> Back to Repo
                    </Link>
                    <span className="text-zinc-500 font-mono hidden sm:inline">{username} / {repo_name} / {filePath}</span>
                </div>
            </div>

            <div className="glass-card overflow-hidden">
                <div className="bg-zinc-900/80 px-4 py-3 border-b border-white/10 flex items-center justify-between">
                    <h3 className="font-mono text-sm text-zinc-300">
                        {fileMeta.file_name}
                    </h3>
                    <span className="text-xs text-zinc-500">
                        {(fileMeta.file_size / 1024).toFixed(2)} KB
                    </span>
                </div>

                <div className="bg-zinc-950 p-4">
                    {isImage ? (
                        <div className="flex justify-center p-8 bg-black/50 rounded-xl overflow-hidden border border-white/5">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={publicUrl} alt={fileMeta.file_name} className="max-w-full h-auto object-contain" />
                        </div>
                    ) : (
                        <CodeEditorContent
                            initialContent={content}
                            isOwner={isOwner}
                            storagePath={storagePath}
                            fileName={fileMeta.file_name}
                        />
                    )}
                </div>
            </div>
        </div>
    )
}
