import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'
import { Lock, Globe, FolderGit2 } from 'lucide-react'
import { FileUploader } from '@/components/repository/FileUploader'
import { FileTree } from '@/components/repository/FileTree'
import Link from 'next/link'

interface PageProps {
    params: Promise<{
        username: string
        repo_name: string
    }>
}

export default async function RepositoryPage({ params }: PageProps) {
    const resolvedParams = await params
    const { username, repo_name } = resolvedParams

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    const { data: profile } = await supabase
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

    const isOwner = user?.id === profile.id

    const { data: files } = await supabase
        .from('files')
        .select('*')
        .eq('repo_id', repo.id)
        .order('file_path', { ascending: true })

    return (
        <div className="container mx-auto px-4 py-12 max-w-5xl">
            <div className="mb-8 border-b border-white/10 pb-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold flex items-center gap-2 mb-2 flex-wrap">
                            <FolderGit2 className="text-blue-500" />
                            <Link href={`/${username}`} className="text-zinc-400 font-normal hover:text-zinc-300 hover:underline transition-colors">
                                {username}
                            </Link>
                            <span className="text-zinc-500">/</span>
                            <span className="text-blue-400">{repo.name}</span>

                            {repo.is_private ? (
                                <span className="ml-2 px-2 py-1 text-xs font-medium bg-zinc-800 text-zinc-400 rounded-lg flex items-center gap-1 border border-white/5">
                                    <Lock size={12} /> Private
                                </span>
                            ) : (
                                <span className="ml-2 px-2 py-1 text-xs font-medium bg-blue-500/10 text-blue-400 rounded-lg flex items-center gap-1 border border-blue-500/20">
                                    <Globe size={12} /> Public
                                </span>
                            )}
                        </h1>
                        <p className="text-zinc-400 mt-2">{repo.description || 'No description provided.'}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                        {isOwner && user && (
                            <FileUploader repoId={repo.id} userId={user.id} />
                        )}
                    </div>
                </div>
            </div>

            <div className="glass-card overflow-hidden">
                <div className="bg-zinc-900/80 px-4 py-3 border-b border-white/10 flex items-center justify-between">
                    <h3 className="font-medium text-sm flex items-center gap-2 text-zinc-300">
                        Files
                    </h3>
                    <span className="text-xs text-zinc-500">
                        {files?.length || 0} items
                    </span>
                </div>

                {files && files.length > 0 ? (
                    <FileTree files={files} baseHref={`/${username}/${repo.name}/blob`} />
                ) : (
                    <div className="p-16 text-center text-zinc-500 flex flex-col items-center">
                        <FolderGit2 size={48} className="mb-4 text-zinc-700" />
                        <h3 className="text-lg font-medium text-zinc-300 mb-1">This repository is empty</h3>
                        <p className="text-sm max-w-xs mx-auto mb-6 text-zinc-500">
                            {isOwner ? "Get started by uploading files or an entire folder structure." : "The owner hasn't uploaded any files yet."}
                        </p>
                        {isOwner && user && <FileUploader repoId={repo.id} userId={user.id} inline />}
                    </div>
                )}
            </div>
        </div>
    )
}
