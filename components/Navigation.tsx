'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, ChevronRight, CheckCircle2, Circle, Menu, X } from 'lucide-react'
import { useProgressStore } from '@/lib/store/progress-store'
import type { CourseStructure } from '@/lib/types'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

interface NavigationProps {
    course: CourseStructure
    activeModuleId: number
    activeLessonNumber: number
}

const Navigation: React.FC<NavigationProps> = ({
    course,
    activeModuleId,
    activeLessonNumber
}) => {
    const [expandedModules, setExpandedModules] = useState<number[]>([activeModuleId])
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const { isLessonCompleted } = useProgressStore()

    const toggleModule = (id: number) => {
        setExpandedModules(prev =>
            prev.includes(id) ? prev.filter(mId => mId !== id) : [...prev, id]
        )
    }

    const NavContent = () => (
        <div className="flex flex-col h-full bg-[#0a0a0a] border-r border-[#262626]">
            {/* Brand / Logo Area */}
            <div className="p-6 border-b border-[#262626]">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#2563eb] flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-105 transition-transform">
                        OC
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-[#fafafa] leading-tight group-hover:text-[#3b82f6] transition-colors">OpenClaw</h1>
                        <p className="text-[10px] uppercase tracking-widest text-[#a1a1a1]">Гайд</p>
                    </div>
                </Link>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
                {course.modules.map((module) => {
                    const isExpanded = expandedModules.includes(module.id)
                    const isActiveModule = module.id === activeModuleId

                    return (
                        <div key={module.id} className="space-y-1">
                            <button
                                onClick={() => toggleModule(module.id)}
                                className={cn(
                                    "w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-all text-left group",
                                    isActiveModule ? "bg-[#141414] text-[#fafafa]" : "text-[#a1a1a1] hover:bg-[#141414] hover:text-[#fafafa]"
                                )}
                            >
                                <span className="text-xl shrink-0">{module.icon}</span>
                                <span className="flex-1 font-medium text-sm truncate">{module.title}</span>
                                {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                            </button>

                            {isExpanded && (
                                <div className="ml-9 space-y-1 pt-1 animate-in fade-in slide-in-from-left-2 duration-200">
                                    {module.lessons.map((lesson) => {
                                        const isActiveLesson = isActiveModule && lesson.lessonNumber === activeLessonNumber
                                        const isDone = isLessonCompleted(lesson.id)

                                        return (
                                            <Link
                                                key={lesson.id}
                                                href={`/module/${module.id}/lesson/${lesson.lessonNumber}`}
                                                className={cn(
                                                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all group",
                                                    isActiveLesson
                                                        ? "text-[#3b82f6] bg-[#3b82f6]/5 font-medium"
                                                        : "text-[#a1a1a1] hover:text-[#fafafa] hover:bg-[#141414]"
                                                )}
                                            >
                                                <div className={cn(
                                                    "shrink-0",
                                                    isDone ? "text-[#22c55e]" : "text-[#262626] group-hover:text-[#a1a1a1]"
                                                )}>
                                                    {isDone ? (
                                                        <CheckCircle2 size={16} data-testid={`completed-${lesson.id}`} />
                                                    ) : (
                                                        <Circle size={16} />
                                                    )}
                                                </div>
                                                <span className="truncate">{lesson.title}</span>
                                            </Link>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    )
                })}
            </nav>

            {/* Footer / Progress Bar */}
            <div className="p-4 border-t border-[#262626] bg-[#141414]/50">
                <div className="flex items-center justify-between text-xs text-[#a1a1a1] mb-2">
                    <span>Ваш прогресс</span>
                    <span>{Math.round(((useProgressStore.getState().completedLessons.length) / course.totalLessons) * 100)}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#262626] rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[#3b82f6] transition-all duration-500"
                        style={{ width: `${Math.round(((useProgressStore.getState().completedLessons.length) / course.totalLessons) * 100)}%` }}
                    />
                </div>
            </div>
        </div>
    )

    return (
        <>
            {/* Mobile Header */}
            <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#0a0a0a] border-b border-[#262626] z-50 flex items-center justify-between px-6">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#3b82f6] flex items-center justify-center text-white font-bold text-sm">
                        OC
                    </div>
                    <span className="font-bold text-[#fafafa]">OpenClaw</span>
                </div>
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="p-2 text-[#fafafa]"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Sidebar Desktop */}
            <aside className="hidden lg:block w-72 h-screen fixed top-0 left-0 z-40">
                <NavContent />
            </aside>

            {/* Sidebar Mobile Overlay */}
            {isMobileMenuOpen && (
                <aside className="lg:hidden fixed inset-0 z-40 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-black/60 shadow-2xl" onClick={() => setIsMobileMenuOpen(false)} />
                    <div className="absolute top-0 left-0 bottom-0 w-72 animate-in slide-in-from-left duration-300">
                        <NavContent />
                    </div>
                </aside>
            )}
        </>
    )
}

export default Navigation
