'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import Link from 'next/link'
import { Loader2, User as UserIcon } from 'lucide-react'

export function ConversationsList({ currentUserId }: { currentUserId: string }) {
    const [conversations, setConversations] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const supabase = createClient()

    useEffect(() => {
        fetchConversations()
    }, [])

    async function fetchConversations() {
        setLoading(true)

        // Bypass auth for demonstration
        /* const { data: msgs } = await supabase
            .from('messages')
            .select('*, sender:profiles!sender_id(id, username, full_name, avatar_url), receiver:profiles!receiver_id(id, username, full_name, avatar_url)')
            .or(`sender_id.eq.${currentUserId},receiver_id.eq.${currentUserId}`)
            .order('created_at', { ascending: false })
            */

        // Fake Delay
        await new Promise(r => setTimeout(r, 600))

        const mockConvos = [
            {
                profile: { id: 'other-user', username: 'alex', full_name: 'Alex Developer', avatar_url: null },
                lastMessage: 'Hey! Are you working on the new feature?',
                timestamp: new Date().toISOString(),
                unread: true
            }
        ]

        setConversations(mockConvos)
        setLoading(false)
    }

    if (loading) return <div className="flex justify-center p-8"><Loader2 className="animate-spin text-zinc-500" /></div>

    if (conversations.length === 0) {
        return (
            <div className="glass-card p-12 text-center text-zinc-500">
                You don't have any conversations yet.
            </div>
        )
    }

    return (
        <div className="glass-card divide-y divide-white/5 overflow-hidden">
            {conversations.map(convo => (
                <Link
                    key={convo.profile.id}
                    href={`/${convo.profile.username}?tab=messages`}
                    className="flex items-center gap-4 p-4 hover:bg-white/5 transition-colors"
                >
                    <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center overflow-hidden border border-white/5 shrink-0">
                        {convo.profile.avatar_url ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={convo.profile.avatar_url} alt="" className="w-full h-full object-cover" />
                        ) : (
                            <UserIcon size={20} className="text-zinc-500" />
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium text-zinc-200 truncate">{convo.profile.full_name || convo.profile.username}</h4>
                            <span className="text-xs text-zinc-500 shrink-0 ml-2">
                                {new Date(convo.timestamp).toLocaleDateString()}
                            </span>
                        </div>
                        <p className={`text-sm truncate ${convo.unread ? 'text-white font-medium' : 'text-zinc-400'}`}>
                            {convo.lastMessage}
                        </p>
                    </div>
                    {convo.unread && (
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0" />
                    )}
                </Link>
            ))}
        </div>
    )
}
