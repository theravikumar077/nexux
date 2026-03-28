'use client'

import { useState } from 'react'
import { Plus, X, Globe, Lock, Loader2 } from 'lucide-react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'

export function CreateRepoModal({ username, isPrimary = false }: { username: string, isPrimary?: boolean }) {
    const [isOpen, setIsOpen] = useState(false)
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [isPrivate, setIsPrivate] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const router = useRouter()
    const supabase = createClient()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            if (!/^[a-zA-Z0-9-_]+$/.test(name)) {
                throw new Error("Repository name can only contain letters, numbers, hyphens, and underscores.")
            }

            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error("Not authenticated")

            const { data: repo, error: insertError } = await supabase
                .from('repositories')
                .insert({
                    user_id: user.id,
                    name: name.toLowerCase(),
                    description,
                    is_private: isPrivate
                })
                .select()
                .single()

            if (insertError) {
                if (insertError.code === '23505') {
                    throw new Error("A repository with this name already exists.")
                }
                throw insertError
            }

            setIsOpen(false)
            setName('')
            setDescription('')
            setIsPrivate(false)

            router.push(`/${username}/${repo.name}`)
            router.refresh()

        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className={
                    isPrimary
                        ? "flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors shadow-lg shadow-blue-500/25"
                        : "w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 transition-colors text-sm font-medium"
                }
            >
                <Plus size={18} />
                {isPrimary ? 'Create Repository' : 'New Repository'}
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="w-full max-w-md bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between p-4 border-b border-white/10">
                            <h2 className="text-lg font-semibold">Create a new repository</h2>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1 rounded-lg hover:bg-white/10 transition-colors text-zinc-400 hover:text-white"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-4 space-y-4">
                            {error && (
                                <div className="p-3 text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-xl">
                                    {error}
                                </div>
                            )}

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-zinc-300">Repository name *</label>
                                <div className="flex items-center gap-2">
                                    <span className="text-zinc-500 bg-zinc-800 px-3 py-2.5 rounded-xl border border-white/5 font-mono text-sm max-w-[120px] truncate">
                                        {username} /
                                    </span>
                                    <input
                                        type="text"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="my-awesome-project"
                                        className="flex-1 min-w-0 bg-zinc-950 border border-white/10 rounded-xl px-3 py-2.5 outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all text-sm font-mono"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-zinc-300">Description <span className="text-zinc-500 font-normal">(optional)</span></label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="What is this repository for?"
                                    className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3 py-2.5 outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all text-sm resize-none h-24"
                                />
                            </div>

                            <div className="space-y-2 pt-2">
                                <label className="text-sm font-medium text-zinc-300">Visibility</label>
                                <div className="space-y-2">
                                    <label className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${!isPrivate ? 'bg-blue-500/5 border-blue-500/30' : 'bg-zinc-950 border-white/5 hover:border-white/10'}`}>
                                        <input
                                            type="radio"
                                            checked={!isPrivate}
                                            onChange={() => setIsPrivate(false)}
                                            className="mt-1"
                                            name="visibility"
                                        />
                                        <div>
                                            <div className="flex items-center gap-1.5 font-medium text-sm text-zinc-200">
                                                <Globe size={16} className="text-zinc-400" /> Public
                                            </div>
                                            <p className="text-xs text-zinc-500 mt-1">Anyone on the internet can see this repository.</p>
                                        </div>
                                    </label>

                                    <label className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${isPrivate ? 'bg-blue-500/5 border-blue-500/30' : 'bg-zinc-950 border-white/5 hover:border-white/10'}`}>
                                        <input
                                            type="radio"
                                            checked={isPrivate}
                                            onChange={() => setIsPrivate(true)}
                                            className="mt-1"
                                            name="visibility"
                                        />
                                        <div>
                                            <div className="flex items-center gap-1.5 font-medium text-sm text-zinc-200">
                                                <Lock size={16} className="text-zinc-400" /> Private
                                            </div>
                                            <p className="text-xs text-zinc-500 mt-1">You choose who can see and commit to this repository.</p>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    className="px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading || !name}
                                    className="flex items-center gap-2 px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading && <Loader2 size={16} className="animate-spin" />}
                                    Create repository
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}
