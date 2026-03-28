'use client'

import { useState, useEffect, useRef } from 'react'
import { Send, Loader2, User as UserIcon } from 'lucide-react'
import { createClient } from '@/utils/supabase/client'

export function ChatInterface({
    currentUserId,
    targetProfile
}: {
    currentUserId: string,
    targetProfile: any
}) {
    const [messages, setMessages] = useState<any[]>([])
    const [newMessage, setNewMessage] = useState('')
    const [loading, setLoading] = useState(true)
    const [sending, setSending] = useState(false)
    const supabase = createClient()
    const messagesEndRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        fetchMessages()

        // Subscribe to new messages
        /* const channel = supabase
            .channel('public:messages')
            .on('postgres_changes', ... )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        } */
    }, [targetProfile.id])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    async function fetchMessages() {
        setLoading(true)
        /* const { data } = await supabase
            .from('messages')
            .select('*')
            ... */

        // Fake delay
        await new Promise(r => setTimeout(r, 600))

        setMessages([
            { id: 1, sender_id: targetProfile.id, receiver_id: currentUserId, content: 'Hey there! Nice profile.', created_at: new Date(Date.now() - 3600000).toISOString() },
            { id: 2, sender_id: currentUserId, receiver_id: targetProfile.id, content: 'Thanks! Just testing things out.', created_at: new Date(Date.now() - 3500000).toISOString() }
        ])
        setLoading(false)

        // Mark as read
        /* await supabase.from('messages')
            .update({ is_read: true })
            ... */
    }

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newMessage.trim() || sending) return

        const content = newMessage.trim()
        setNewMessage('')
        setSending(true)

        // Optimistic UI
        const tempMsg = {
            id: 'temp-' + Date.now(),
            sender_id: currentUserId,
            receiver_id: targetProfile.id,
            content,
            created_at: new Date().toISOString()
        }
        setMessages(prev => [...prev, tempMsg])

        // await supabase.from('messages').insert(...)

        // Fake delay
        await new Promise(r => setTimeout(r, 400))

        setSending(false)
    }

    return (
        <div className="flex flex-col h-[600px] glass-card overflow-hidden">
            <div className="p-4 border-b border-white/10 bg-zinc-900/80 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center overflow-hidden border border-white/5 shrink-0">
                    {targetProfile.avatar_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={targetProfile.avatar_url} alt="" className="w-full h-full object-cover" />
                    ) : (
                        <UserIcon size={18} className="text-zinc-500" />
                    )}
                </div>
                <div>
                    <h3 className="font-semibold">{targetProfile.full_name || targetProfile.username}</h3>
                    <p className="text-xs text-zinc-400">@{targetProfile.username}</p>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-950/50">
                {loading ? (
                    <div className="h-full flex items-center justify-center">
                        <Loader2 size={24} className="animate-spin text-zinc-500" />
                    </div>
                ) : messages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-zinc-500">
                        <p>No messages yet.</p>
                        <p className="text-sm">Send a message to start the conversation.</p>
                    </div>
                ) : (
                    messages.map(msg => {
                        const isMe = msg.sender_id === currentUserId
                        return (
                            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                <div
                                    className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${isMe
                                        ? 'bg-blue-600 text-white rounded-br-sm'
                                        : 'bg-zinc-800 border border-white/5 text-zinc-200 rounded-bl-sm'
                                        }`}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        )
                    })
                )}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-zinc-900/80 flex gap-2">
                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-zinc-950 border border-white/10 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all text-sm"
                />
                <button
                    type="submit"
                    disabled={!newMessage.trim() || sending}
                    className="w-11 h-11 flex items-center justify-center rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-colors shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                >
                    {sending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} className="translate-x-0.5" />}
                </button>
            </form>
        </div>
    )
}
