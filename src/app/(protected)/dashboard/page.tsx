import { createClient } from '@/utils/supabase/server'
import { FolderGit2, Plus, Clock, Globe, Lock, Search, FileUp, UserCircle } from 'lucide-react'
import Link from 'next/link'
import { CreateRepoModal } from '@/components/repository/CreateRepoModal'

export default async function DashboardPage() {
    // Bypass auth for demonstration
    // const supabase = await createClient()
    // const { data: { user } } = await supabase.auth.getUser()

    // if (!user) return null // Handled by middleware

    // Get user profile for username
    /* const { data: profile } = await supabase
        .from('profiles')
        .select('username')
        .eq('id', user.id)
        .single()
    */
    const user = { id: 'mock-123' }
    const username = 'demo_user'

    /* const { data: myRepos } = await supabase
        .from('repositories')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false })
    */
    const myRepos = [
        { id: 1, name: 'nexus-demo-repo', description: 'A sample mocked repository to view without auth.', is_private: false, updated_at: new Date().toISOString() },
        { id: 2, name: 'private-notes', description: 'Some private notes.', is_private: true, updated_at: new Date().toISOString() }
    ]

    /* const { data: recentRepos } = await supabase
        .from('repositories')
        .select('*, profiles(username)')
        .eq('is_private', false)
        .order('created_at', { ascending: false })
        .limit(10)
    */
    const recentRepos = [
        { id: 3, name: 'awesome-web-app', description: 'An awesome web app.', is_private: false, created_at: new Date().toISOString(), profiles: { username: 'other_user' } }
    ]

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
            <div className="flex flex-col md:flex-row gap-8">

                {/* Left Sidebar: Quick Actions & Profile */}
                <div className="w-full md:w-1/4 space-y-6">
                    <div className="glass-card p-6">
                        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
                        <div className="space-y-2">
                            <CreateRepoModal username={username} />

                            <Link href={`/${username}`} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-800/50 hover:bg-zinc-800 border border-white/5 transition-colors text-sm font-medium text-zinc-300">
                                <FileUp size={18} className="text-green-400" />
                                Upload Files
                            </Link>
                            <Link href="/settings" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-800/50 hover:bg-zinc-800 border border-white/5 transition-colors text-sm font-medium text-zinc-300">
                                <UserCircle size={18} className="text-purple-400" />
                                Edit Profile
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="w-full md:w-3/4 space-y-8">

                    {/* Your Repositories */}
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <FolderGit2 className="text-blue-500" />
                                Your Repositories
                            </h2>
                        </div>

                        {myRepos && myRepos.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {myRepos.map((repo) => (
                                    <Link href={`/${username}/${repo.name}`} key={repo.id} className="glass-card p-5 group hover:border-blue-500/50 transition-colors flex flex-col h-full">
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
                                        <div className="text-xs text-zinc-500 flex items-center gap-1 mt-auto">
                                            <Clock size={12} />
                                            Updated {new Date(repo.updated_at).toLocaleDateString()}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="glass-card p-12 text-center flex flex-col items-center justify-center">
                                <FolderGit2 size={48} className="text-zinc-600 mb-4" />
                                <h3 className="text-lg font-medium text-zinc-300 mb-2">No repositories yet</h3>
                                <p className="text-sm text-zinc-500 max-w-sm mb-6">
                                    Create your first repository to start hosting your code, sharing with developers, and growing your portfolio.
                                </p>
                                <CreateRepoModal username={username} isPrimary />
                            </div>
                        )}
                    </section>

                    {/* Recent Public Repositories */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <Globe className="text-purple-500" />
                            Recent Repositories
                        </h2>

                        {recentRepos && recentRepos.length > 0 ? (
                            <div className="glass-card overflow-hidden divide-y divide-white/5">
                                {recentRepos.map((repo) => (
                                    <Link href={`/${repo.profiles?.username}/${repo.name}`} key={repo.id} className="flex items-start sm:items-center justify-between p-4 hover:bg-white/5 transition-colors gap-4 flex-col sm:flex-row">
                                        <div className="flex items-center gap-3 w-full sm:w-auto">
                                            <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center shrink-0">
                                                <FolderGit2 size={20} className="text-zinc-400" />
                                            </div>
                                            <div className="min-w-0">
                                                <h4 className="font-medium text-blue-400 hover:underline truncate">
                                                    {repo.profiles?.username} / {repo.name}
                                                </h4>
                                                <p className="text-sm text-zinc-500 truncate mt-0.5">
                                                    {repo.description || 'No description'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-xs text-zinc-500 whitespace-nowrap hidden sm:block">
                                            {new Date(repo.created_at).toLocaleDateString()}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="glass-card p-8 text-center text-zinc-500">
                                No recent public repositories found.
                            </div>
                        )}
                    </section>

                </div>
            </div>
        </div>
    )
}
