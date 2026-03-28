'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, Loader2, User as UserIcon } from 'lucide-react'
import { createClient } from '@/utils/supabase/client'
import Link from 'next/link'

export function SearchUsers() {
    const [query, setQuery] = useState('')
    const [results, setResults] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [isOpen, setIsOpen] = useState(false)

    const supabase = createClient()
    const wrapperRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    useEffect(() => {
        const searchUsers = async () => {
            if (!query.trim()) {
                setResults([])
                return
            }

            setLoading(true)
            const { data, error } = await supabase
                .from('profiles')
                .select('username, full_name, avatar_url')
                .ilike('username', `%${query}%`)
                .limit(5)

            if (!error && data) {
                setResults(data)
            }
            setLoading(false)
        }

        const timeoutId = setTimeout(() => {
            searchUsers()
        }, 300)

        return () => clearTimeout(timeoutId)
    }, [query])

    return (
        <div className="relative w-full max-w-sm hidden md:block" ref={wrapperRef}>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={16} className="text-zinc-500" />
                </div>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value)
                        setIsOpen(true)
                    }}
                    onFocus={() => setIsOpen(true)}
                    className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-white/10 rounded-full text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all font-mono"
                    placeholder="Search developers..."
                />
                {loading && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <Loader2 size={14} className="animate-spin text-zinc-500" />
                    </div>
                )}
            </div>

            {isOpen && query.trim().length > 0 && (
                <div className="absolute top-full mt-2 w-full bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="p-2 empty:hidden">
                        {results.length > 0 ? (
                            results.map((user) => (
                                <Link
                                    key={user.username}
                                    href={`/${user.username}`}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-3 p-2 hover:bg-white/5 rounded-xl transition-colors"
                                >
                                    <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center overflow-hidden shrink-0 border border-white/5">
                                        {user.avatar_url ? (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img src={user.avatar_url} alt="" className="w-full h-full object-cover" />
                                        ) : (
                                            <UserIcon size={14} className="text-zinc-500" />
                                        )}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium text-zinc-200 truncate">{user.full_name || user.username}</p>
                                        <p className="text-xs text-zinc-500 font-mono truncate">@{user.username}</p>
                                    </div>
                                </Link>
                            ))
                        ) : !loading ? (
                            <div className="p-4 text-center text-sm text-zinc-500">
                                No developers found.
                            </div>
                        ) : null}
                    </div>
                </div>
            )}
        </div>
    )
}
