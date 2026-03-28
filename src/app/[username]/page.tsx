import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'
import { Lock, Globe, FolderGit2, MessageSquare, Settings, User as UserIcon } from 'lucide-react'
import Link from 'next/link'
import { ChatInterface } from '@/components/chat/ChatInterface'
import { ConversationsList } from '@/components/chat/ConversationsList'

interface PageProps {
    params: Promise<{ username: string }>
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function UserProfilePage({ params, searchParams }: PageProps) {
    const resolvedParams = await params
    const resolvedSearchParams = await searchParams
    const { username } = resolvedParams
    const tab = typeof resolvedSearchParams.tab === 'string' ? resolvedSearchParams.tab : 'repos'

    // const supabase = await createClient()
    // const { data: { user } } = await supabase.auth.getUser()

    /* const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('username', username)
        .single()

    if (!profile) {
        notFound()
    }
    */
    const user = { id: 'mock-123' }
    const profile = { id: 'mock-123', username: username, full_name: 'Demo User', bio: 'This is a mocked profile to demonstrate the UI without needing Supabase auth or data.', avatar_url: null }

    const isOwner = true // user?.id === profile.id

    /* const { data: repos } = await supabase
        .from('repositories')
        .select('*')
        .eq('user_id', profile.id)
        .order('updated_at', { ascending: false })
    */
    const repos = [
        { id: 1, name: 'demo-repo', description: 'A demo repository', is_private: false, updated_at: new Date().toISOString() }
    ]

    return (
        <div className="container mx-auto px-4 py-12 max-w-6xl">
            <div className="flex flex-col md:flex-row gap-8">

                {/* Left Sidebar: Profile Details */}
                <div className="w-full md:w-1/4 space-y-6">
                    <div className="glass-card p-6 flex flex-col items-center md:items-start text-center md:text-left sticky top-24">
                        <div className="w-32 h-32 rounded-full bg-zinc-800 border-4 border-white/10 flex items-center justify-center overflow-hidden mb-4 shadow-xl">
                            {profile.avatar_url ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={profile.avatar_url}
                                    alt={profile.username}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <UserIcon size={48} className="text-zinc-600" />
                            )}
                        </div>

                        <h1 className="text-2xl font-bold">
                            {profile.full_name || profile.username}
                        </h1>
                        <h2 className="text-zinc-400 font-mono text-sm mb-4">
                            @{profile.username}
                        </h2>

                        {profile.bio && (
                            <p className="text-zinc-300 text-sm mb-6 leading-relaxed">
                                {profile.bio}
                            </p>
                        )}

                        <div className="w-full flex flex-col gap-3 mt-4">
                            {isOwner ? (
                                <Link href="/settings" className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-white/5 transition-colors text-sm font-medium text-zinc-300 hover:text-white">
                                    <Settings size={16} /> Edit Profile
                                </Link>
                            ) : (
                                user && (
                                    <Link href={`/${profile.username}?tab=messages`} className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors shadow-lg shadow-blue-500/25 text-sm">
                                        <MessageSquare size={16} /> Message Owner
                                    </Link>
                                )
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Content: Tabs */}
                <div className="w-full md:w-3/4 space-y-6">
                    <div className="flex items-center gap-6 border-b border-white/10">
                        <Link
                            href={`/${profile.username}?tab=repos`}
                            className={`pb-4 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors ${tab === 'repos' ? 'border-blue-500 text-white' : 'border-transparent text-zinc-400 hover:text-zinc-300'
                                }`}
                        >
                            <FolderGit2 size={18} />
                            Repositories
                            <span className="ml-1 px-2 py-0.5 rounded-full bg-zinc-800 text-xs font-mono">{repos?.length || 0}</span>
                        </Link>

                        {user && (
                            <Link
                                href={`/${profile.username}?tab=messages`}
                                className={`pb-4 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors ${tab === 'messages' ? 'border-blue-500 text-white' : 'border-transparent text-zinc-400 hover:text-zinc-300'
                                    }`}
                            >
                                <MessageSquare size={18} />
                                Messages
                            </Link>
                        )}
                    </div>

                    <div className="pt-2">
                        {tab === 'repos' && (
                            !repos || repos.length === 0 ? (
                                <div className="glass-card p-12 text-center text-zinc-500">
                                    This user hasn't created any public repositories yet.
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {repos.map((repo) => (
                                        <Link href={`/${profile.username}/${repo.name}`} key={repo.id} className="glass-card p-5 group hover:border-blue-500/50 transition-colors flex flex-col h-full">
                                            <div className="flex items-start justify-between mb-2">
                                                <h3 className="text-lg font-semibold text-blue-400 group-hover:text-blue-300 transition-colors break-all">
                                                    {repo.name}
                                                </h3>
                                                {repo.is_private ? (
                                                    <span className="px-2 py-1 text-xs font-medium bg-zinc-800 text-zinc-400 rounded-lg flex items-center gap-1">
                                                        <Lock size={12} /> Private
                                                    </span>
                                                ) : (
                                                    <span className="px-2 py-1 text-xs font-medium bg-blue-500/10 text-blue-400 rounded-lg flex items-center gap-1">
                                                        <Globe size={12} /> Public
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm text-zinc-400 mb-4 flex-1 line-clamp-2">
                                                {repo.description || 'No description provided.'}
                                            </p>
                                            <div className="text-xs text-zinc-500 flex items-center gap-4 mt-auto">
                                                <span className="flex items-center gap-1">
                                                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                                                    Code
                                                </span>
                                                <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            )
                        )}

                        {tab === 'messages' && user && (
                            isOwner ? (
                                <ConversationsList currentUserId={user.id} />
                            ) : (
                                <ChatInterface currentUserId={user.id} targetProfile={profile} />
                            )
                        )}
                    </div>
                </div>

            </div>
        </div>
    )
}
