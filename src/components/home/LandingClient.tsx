'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FolderGit2, Code2, Users, MessageSquare, ArrowRight } from 'lucide-react'

const FADE_UP = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const STAGGER = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
}

export function LandingClient() {
    return (
        <div className="flex flex-col items-center overflow-hidden">
            {/* Hero Section */}
            <section className="w-full max-w-6xl mx-auto px-4 pt-32 pb-24 text-center">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={STAGGER}
                    className="space-y-8"
                >
                    <motion.div variants={FADE_UP} className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-sm text-blue-400 font-medium">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        NEXUS is now live
                    </motion.div>

                    <motion.h1 variants={FADE_UP} className="text-5xl md:text-7xl font-extrabold tracking-tight">
                        Where Code Connects <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-500">
                            Developers
                        </span>
                    </motion.h1>

                    <motion.p variants={FADE_UP} className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-400">
                        NEXUS is a modern developer hub where users can create repositories, upload files and folders, manage and edit code, explore projects, and connect with other developers.
                    </motion.p>

                    <motion.div variants={FADE_UP} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                        <Link href="/signup" className="flex items-center gap-2 px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors shadow-lg shadow-blue-500/25 w-full sm:w-auto justify-center">
                            Get Started
                            <ArrowRight size={18} />
                        </Link>
                        <Link href="/login" className="flex items-center gap-2 px-8 py-4 rounded-full glass hover:bg-white/10 text-white font-medium transition-colors w-full sm:w-auto justify-center">
                            Login
                        </Link>
                    </motion.div>
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="w-full max-w-6xl mx-auto px-4 py-24 border-t border-white/5">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Everything you need</h2>
                    <p className="text-zinc-400">A complete toolset for modern development collaboration.</p>
                </div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={STAGGER}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {FEATURES.map((feature, i) => (
                        <motion.div
                            key={i}
                            variants={FADE_UP}
                            className="glass-card p-6 flex flex-col items-start text-left group hover:border-blue-500/50 transition-colors"
                        >
                            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                            <p className="text-zinc-400 text-sm leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </section>
        </div>
    )
}

const FEATURES = [
    {
        icon: <FolderGit2 size={24} />,
        title: "Repositories",
        description: "Create and manage repositories seamlessly. Upload files and entire folder structures instantly."
    },
    {
        icon: <Code2 size={24} />,
        title: "Code Editor",
        description: "View and edit your code directly in the browser with our built-in powerful text editor."
    },
    {
        icon: <Users size={24} />,
        title: "Explore",
        description: "Search and discover other talented developers. Explore their public repositories and projects."
    },
    {
        icon: <MessageSquare size={24} />,
        title: "Connect",
        description: "Message repository owners directly. Collaborate and discuss projects in real-time."
    }
]
