'use client'

import Link from 'next/link'
import { User } from '@supabase/supabase-js'
import { LogOut, User as UserIcon, Settings, CodeSquare } from 'lucide-react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { SearchUsers } from '@/components/layout/SearchUsers'

export function Navbar({ user }: { user: User | null }) {
    const router = useRouter()
    const supabase = createClient()

    const handleLogout = async () => {
        // await supabase.auth.signOut()
        alert("Authentication is disabled in Demo Mode.")
        router.push('/')
        router.refresh()
    }

    return (
        <nav className="sticky top-0 z-50 w-full glass-panel border-b border-white/10">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tighter">
                    <CodeSquare className="text-blue-500" />
                    <span>NEXUS</span>
                </Link>

                <div className="flex-1 flex justify-center px-4 max-w-xl mx-auto">
                    <SearchUsers />
                </div>

                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            <Link href="/dashboard" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
                                Dashboard
                            </Link>
                            <div className="relative group">
                                <button className="flex items-center gap-2 w-8 h-8 rounded-full bg-zinc-800 border border-white/10 justify-center transition-colors hover:bg-zinc-700">
                                    <UserIcon size={16} />
                                </button>
                                <div className="absolute right-0 top-full mt-2 w-48 rounded-xl bg-zinc-900 border border-white/10 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                    <div className="p-2 space-y-1">
                                        <Link href={`/${user.user_metadata?.username || user.id}`} className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                                            <UserIcon size={14} /> Profile
                                        </Link>
                                        <Link href="/settings" className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                                            <Settings size={14} /> Settings
                                        </Link>
                                        <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg transition-colors">
                                            <LogOut size={14} /> Logout
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
                                Login
                            </Link>
                            <Link href="/signup" className="text-sm font-medium px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white transition-colors shadow-lg shadow-blue-500/20">
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    )
}
