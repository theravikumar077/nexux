'use client'

import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { Loader2, AlertCircle } from 'lucide-react'
import Link from 'next/link'

interface AuthFormProps {
    type: 'login' | 'signup'
}

export function AuthForm({ type }: AuthFormProps) {
    const router = useRouter()
    const supabase = createClient()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [username, setUsername] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            if (type === 'signup') {
                // Validate username (alphanumeric and underscores)
                if (!/^[a-zA-Z0-9_]+$/.test(username)) {
                    throw new Error("Username can only contain letters, numbers, and underscores.")
                }

                // Bypass auth for demonstration
                // const { error: signUpError } = await supabase.auth.signUp(...)
                // if (signUpError) throw signUpError

                // Fake delay
                await new Promise(r => setTimeout(r, 1000))

                router.push('/dashboard')
                router.refresh()

            } else {
                // Bypass auth for demonstration
                // const { error: signInError } = await supabase.auth.signInWithPassword(...)
                // if (signInError) throw signInError

                // Fake delay
                await new Promise(r => setTimeout(r, 1000))

                router.push('/dashboard')
                router.refresh()
            }
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="w-full max-w-md mx-auto p-8 glass-card">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2">
                    {type === 'login' ? 'Welcome back' : 'Create an account'}
                </h1>
                <p className="text-zinc-400">
                    {type === 'login'
                        ? 'Enter your details to access your account'
                        : 'Join NEXUS to start building and connecting'}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/50 text-red-500 text-sm flex items-start gap-2">
                        <AlertCircle size={16} className="mt-0.5 shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                {type === 'signup' && (
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-300">Username</label>
                        <input
                            type="text"
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-4 py-2 rounded-xl bg-zinc-900 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all placeholder:text-zinc-600"
                            placeholder="developer_name"
                            minLength={3}
                            maxLength={20}
                        />
                    </div>
                )}

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">Email address</label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl bg-zinc-900 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all placeholder:text-zinc-600"
                        placeholder="you@example.com"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">Password</label>
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl bg-zinc-900 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all placeholder:text-zinc-600"
                        placeholder="••••••••"
                        minLength={6}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors shadow-lg shadow-blue-500/25 flex justify-center items-center gap-2 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading && <Loader2 size={18} className="animate-spin" />}
                    {type === 'login' ? 'Sign In' : 'Sign Up'}
                </button>
            </form>

            <div className="mt-6 text-center text-sm text-zinc-400">
                {type === 'login' ? (
                    <>
                        Don't have an account?{' '}
                        <Link href="/signup" className="text-blue-400 hover:text-blue-300 hover:underline">
                            Sign up
                        </Link>
                    </>
                ) : (
                    <>
                        Already have an account?{' '}
                        <Link href="/login" className="text-blue-400 hover:text-blue-300 hover:underline">
                            Sign in
                        </Link>
                    </>
                )}
            </div>
        </div>
    )
}
