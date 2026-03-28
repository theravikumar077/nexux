'use client'

import { useState, useMemo } from 'react'
import { Folder, FolderOpen, FileCode2, FileText, FileImage, FileIcon, ChevronRight, ChevronDown } from 'lucide-react'
import Link from 'next/link'

type TreeNode = {
    name: string
    path: string
    isDirectory: boolean
    children: Record<string, TreeNode>
    fileData?: any
}

function buildTree(files: any[]) {
    const root: TreeNode = { name: 'root', path: '', isDirectory: true, children: {} }

    files.forEach(file => {
        const parts = file.file_path.split('/')
        let current = root
        let currentPath = ''

        parts.forEach((part: string, index: number) => {
            currentPath = currentPath === '' ? part : `${currentPath}/${part}`

            if (!current.children[part]) {
                current.children[part] = {
                    name: part,
                    path: currentPath,
                    isDirectory: index < parts.length - 1,
                    children: {},
                    fileData: index === parts.length - 1 ? file : undefined
                }
            }
            current = current.children[part]
        })
    })

    return root
}

function getFileIcon(filename: string) {
    const ext = filename.split('.').pop()?.toLowerCase()
    if (['ts', 'tsx', 'js', 'jsx', 'json', 'html', 'css', 'sql'].includes(ext || '')) {
        return <FileCode2 size={16} className="text-blue-400" />
    }
    if (['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp'].includes(ext || '')) {
        return <FileImage size={16} className="text-purple-400" />
    }
    return <FileText size={16} className="text-zinc-400" />
}

function FileTreeNode({ node, baseHref, level = 0 }: { node: TreeNode, baseHref: string, level?: number }) {
    const [isOpen, setIsOpen] = useState(false)

    if (!node.isDirectory) {
        return (
            <Link
                href={`${baseHref}/${node.path}`}
                className="flex items-center gap-2 py-1.5 px-2 hover:bg-white/5 rounded-lg transition-colors group cursor-pointer"
                style={{ paddingLeft: `${level * 16 + 8}px` }}
            >
                <span className="w-4 h-4 shrink-0 flex items-center justify-center opacity-0"></span>
                {getFileIcon(node.name)}
                <span className="text-sm text-zinc-300 group-hover:text-white truncate">
                    {node.name}
                </span>
            </Link>
        )
    }

    const sortedChildren = Object.values(node.children).sort((a, b) => {
        if (a.isDirectory && !b.isDirectory) return -1
        if (!a.isDirectory && b.isDirectory) return 1
        return a.name.localeCompare(b.name)
    })

    return (
        <div>
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 py-1.5 px-2 hover:bg-white/5 rounded-lg transition-colors cursor-pointer group select-none"
                style={{ paddingLeft: `${level * 16 + 8}px` }}
            >
                <span className="w-4 h-4 shrink-0 flex items-center justify-center text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </span>
                {isOpen ? <FolderOpen size={16} className="text-blue-400" /> : <Folder size={16} className="text-blue-500" />}
                <span className="text-sm text-zinc-300 group-hover:text-white truncate">
                    {node.name}
                </span>
            </div>

            {isOpen && (
                <div className="flex flex-col">
                    {sortedChildren.map(child => (
                        <FileTreeNode key={child.path} node={child} baseHref={baseHref} level={level + 1} />
                    ))}
                </div>
            )}
        </div>
    )
}

export function FileTree({ files, baseHref }: { files: any[], baseHref: string }) {
    const tree = useMemo(() => buildTree(files), [files])

    const topLevelNodes = Object.values(tree.children).sort((a, b) => {
        if (a.isDirectory && !b.isDirectory) return -1
        if (!a.isDirectory && b.isDirectory) return 1
        return a.name.localeCompare(b.name)
    })

    return (
        <div className="py-2 bg-zinc-950 min-h-[400px]">
            {topLevelNodes.map(node => (
                <FileTreeNode key={node.path} node={node} baseHref={baseHref} />
            ))}
        </div>
    )
}
