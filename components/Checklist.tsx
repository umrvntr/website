'use client'

import React from 'react'
import { CheckCircle2, Circle } from 'lucide-react'
import { useProgressStore } from '@/lib/store/progress-store'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

interface ChecklistProps {
    moduleId: number
    items: string[]
}

const Checklist: React.FC<ChecklistProps> = ({ moduleId, items }) => {
    const { toggleChecklistItem, isChecklistItemCompleted } = useProgressStore()

    const completedCount = items.filter(item => isChecklistItemCompleted(moduleId, item)).length

    return (
        <div className="my-10 p-6 rounded-2xl bg-[#141414] border border-[#262626] shadow-xl">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-bold text-[#fafafa]">Чеклист модуля</h3>
                    <p className="text-sm text-[#a1a1a1] mt-1">Отмечай шаги по мере выполнения</p>
                </div>
                <div className="px-3 py-1 bg-[#262626] rounded-full text-sm font-medium text-[#3b82f6]">
                    {completedCount} / {items.length}
                </div>
            </div>

            <div className="space-y-3">
                {items.map((item, index) => {
                    const isDone = isChecklistItemCompleted(moduleId, item)

                    return (
                        <div
                            key={index}
                            role="button"
                            tabIndex={0}
                            onClick={() => toggleChecklistItem(moduleId, item)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    toggleChecklistItem(moduleId, item)
                                }
                            }}
                            className={cn(
                                "group flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]",
                                isDone
                                    ? "bg-[#22c55e]/5 border-[#22c55e]/30 scale-[0.99]"
                                    : "bg-[#1a1a1a] border-[#262626] hover:border-[#3b82f6]/50"
                            )}
                        >
                            <div className={cn(
                                "transition-colors",
                                isDone ? "text-[#22c55e]" : "text-[#a1a1a1] group-hover:text-[#3b82f6]"
                            )}>
                                {isDone ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                            </div>

                            <span className={cn(
                                "flex-1 text-base transition-all",
                                isDone ? "text-[#a1a1a1] line-through opacity-70" : "text-[#fafafa]"
                            )}>
                                {item}
                            </span>

                            {isDone && (
                                <div className="text-[10px] uppercase font-bold tracking-widest text-[#22c55e]/50">
                                    Готово
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>

            {completedCount === items.length && items.length > 0 && (
                <div className="mt-6 p-4 rounded-xl bg-[#22c55e]/10 border border-[#22c55e]/20 text-[#22c55e] text-center text-sm font-medium animate-in fade-in slide-in-from-bottom-2 duration-500">
                    🎉 Молодец! Ты полностью закрыл этот модуль.
                </div>
            )}
        </div>
    )
}

export default Checklist
