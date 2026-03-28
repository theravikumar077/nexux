'use client'

import { useState, useRef, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Loader2, Camera, User as UserIcon, AlertCircle, CheckCircle2 } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function SettingsForm({ initialProfile }: { initialProfile: any }) {
    const [fullName, setFullName] = useState(initialProfile?.full_name || '')
    const [bio, setBio] = useState(initialProfile?.bio || '')
    const [avatarUrl, setAvatarUrl] = useState(initialProfile?.avatar_url || '')

    const [loading, setLoading] = useState(false)
    const [uploading, setUploading] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

    const fileInputRef = useRef<HTMLInputElement>(null)
    const supabase = createClient()
    const router = useRouter()

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setMessage(null)

        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error("Not authenticated")

            const { error } = await supabase
                .from('profiles')
                .update({
                    full_name: fullName,
                    bio,
                    updated_at: new Date().toISOString()
                })
                .eq('id', user.id)

            if (error) throw error

            setMessage({ type: 'success', text: 'Profile updated successfully!' })
            router.refresh()
        } catch (err: any) {
            setMessage({ type: 'error', text: err.message })
        } finally {
            setLoading(false)
        }
    }

    const uploadAvatar = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            setUploading(true)
            setMessage(null)

            if (!e.target.files || e.target.files.length === 0) {
                throw new Error('You must select an image to upload.')
            }

            const file = e.target.files[0]
            const fileExt = file.name.split('.').pop()
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error("Not authenticated")

            const filePath = `${user.id}/avatar.${fileExt}`

            const { error: uploadError } = await supabase.storage
                .from('avatars')
                .upload(filePath, file, { upsert: true })

            if (uploadError) throw uploadError

            const { data } = supabase.storage.from('avatars').getPublicUrl(filePath)

            // Add a timestamp query param to bypass browser cache
            const finalUrl = `${data.publicUrl}?t=${new Date().getTime()}`

            const { error: updateError } = await supabase
                .from('profiles')
                .update({ avatar_url: finalUrl })
                .eq('id', user.id)

            if (updateError) throw updateError

            setAvatarUrl(finalUrl)
            setMessage({ type: 'success', text: 'Avatar updated!' })
            router.refresh()

        } catch (err: any) {
            setMessage({ type: 'error', text: err.message })
        } finally {
            setUploading(false)
        }
    }

    return (
        <div className="glass-card p-6 md:p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 border-b border-white/10 pb-4">Profile Settings</h2>

            {message && (
                <div className={`p-4 mb-6 rounded-xl flex items-start gap-3 border ${message.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
                    {message.type === 'success' ? <CheckCircle2 size={20} className="shrink-0 mt-0.5" /> : <AlertCircle size={20} className="shrink-0 mt-0.5" />}
                    <p className="text-sm">{message.text}</p>
                </div>
            )}

            {/* Avatar Section */}
            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start mb-8 pb-8 border-b border-white/10">
                <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                    <div className="w-24 h-24 rounded-full bg-zinc-800 border-4 border-white/10 flex items-center justify-center overflow-hidden">
                        {avatarUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={avatarUrl}
                                alt="Avatar"
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <UserIcon size={40} className="text-zinc-600" />
                        )}
                    </div>
                    <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        {uploading ? <Loader2 size={20} className="animate-spin text-white" /> : <Camera size={20} className="text-white" />}
                    </div>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={uploadAvatar}
                        accept="image/*"
                        className="hidden"
                    />
                </div>
                <div className="text-center sm:text-left">
                    <h3 className="text-lg font-semibold mb-1">Avatar</h3>
                    <p className="text-sm text-zinc-400 mb-3">Click on the image to upload a new avatar. Max size 2MB.</p>
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                        className="px-4 py-2 text-sm font-medium rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                    >
                        {uploading ? 'Uploading...' : 'Change avatar'}
                    </button>
                </div>
            </div>

            <form onSubmit={handleUpdate} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">Display Name</label>
                    <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-900 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all"
                        placeholder="John Doe"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">Bio</label>
                    <textarea
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all resize-none h-32"
                        placeholder="Tell us a little about yourself..."
                        maxLength={160}
                    />
                    <p className="text-xs text-zinc-500 text-right">{bio.length} / 160</p>
                </div>

                <div className="pt-4 flex justify-end">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors shadow-lg shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading && <Loader2 size={16} className="animate-spin" />}
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    )
}
