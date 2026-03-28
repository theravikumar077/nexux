import Link from 'next/link'
import { CodeSquare, Github, Twitter, Linkedin } from 'lucide-react'

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-zinc-950 mt-auto">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xl font-bold tracking-tighter">
                        <CodeSquare className="text-blue-500" />
                        <span>NEXUS</span>
                    </div>

                    <p className="text-zinc-500 text-sm">
                        © {new Date().getFullYear()} NEXUS Developer Platform. Non-functional demo.
                    </p>

                    <div className="flex items-center gap-4 text-zinc-500">
                        <Link href="#" className="hover:text-zinc-300 transition-colors">
                            <Github size={18} />
                        </Link>
                        <Link href="#" className="hover:text-zinc-300 transition-colors">
                            <Twitter size={18} />
                        </Link>
                        <Link href="#" className="hover:text-zinc-300 transition-colors">
                            <Linkedin size={18} />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
