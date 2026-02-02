'use client'

import React, { useState } from 'react'
import { Check, Copy } from 'lucide-react'

interface CodeBlockProps {
    code: string
    language?: string
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, language = 'bash' }) => {
    const [isCopied, setIsCopied] = useState(false)

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(code)
            setIsCopied(true)
            setTimeout(() => setIsCopied(false), 2000)
        } catch (err) {
            console.error('Failed to copy code:', err)
        }
    }

    return (
        <div className="relative my-6 rounded-xl overflow-hidden bg-[#1e1e1e] border border-[#262626] group">
            {/* Header / Top Bar */}
            <div className="flex items-center justify-between px-4 py-2 bg-[#1a1a1a] border-b border-[#262626]">
                <div className="flex items-center gap-2">
                    {/* Decorative dots */}
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/20"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/20"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/20"></div>
                    </div>
                    <span className="text-xs font-mono text-[#a1a1a1] uppercase tracking-wider ml-2">
                        {language}
                    </span>
                </div>

                <button
                    onClick={handleCopy}
                    aria-label="Copy code"
                    className="p-1.5 rounded-md hover:bg-[#262626] transition-colors text-[#a1a1a1] hover:text-[#fafafa]"
                >
                    {isCopied ? (
                        <div className="flex items-center gap-1.5 text-xs text-[#27c93f]">
                            <Check size={14} />
                            <span>Copied!</span>
                        </div>
                    ) : (
                        <Copy size={16} />
                    )}
                </button>
            </div>

            {/* Code Content */}
            <div className="p-4 overflow-x-auto">
                <pre className="font-mono text-sm leading-relaxed text-[#d4d4d4]">
                    <code>{code}</code>
                </pre>
            </div>

            {/* Subtle bottom gradient for long blocks */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#262626] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
    )
}

export default CodeBlock
