'use client'

import React from 'react'
import { CheckCircle2, Circle, Sparkles } from 'lucide-react'
import { useProgressStore } from '@/lib/store/progress-store'

interface LessonCompleteProps {
    moduleId: number
    lessonNumber: number
    exercise: string
}

const LessonComplete: React.FC<LessonCompleteProps> = ({ moduleId, lessonNumber, exercise }) => {
    const { toggleLesson, isLessonCompleted } = useProgressStore()
    const lessonId = `${moduleId}-${lessonNumber}`
    const isCompleted = isLessonCompleted(lessonId)

    return (
        <div className="my-12 space-y-4">
            {/* Exercise Block */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#3b82f6]/10 to-[#8b5cf6]/10 border border-[#3b82f6]/20">
                <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="text-[#3b82f6]" size={20} />
                    <h3 className="text-lg font-bold text-[#fafafa]">Практическое задание</h3>
                </div>
                <p className="text-[#a1a1a1] leading-relaxed">{exercise}</p>
            </div>

            {/* Complete Button */}
            <button
                onClick={() => toggleLesson(lessonId)}
                className={`
                    w-full p-4 rounded-xl border-2 flex items-center justify-center gap-3
                    font-bold text-lg transition-all duration-300
                    ${isCompleted
                        ? 'bg-[#22c55e]/10 border-[#22c55e] text-[#22c55e]'
                        : 'bg-[#141414] border-[#262626] text-[#a1a1a1] hover:border-[#3b82f6] hover:text-[#3b82f6]'
                    }
                `}
            >
                {isCompleted ? (
                    <>
                        <CheckCircle2 size={24} />
                        <span>Урок пройден ✓</span>
                    </>
                ) : (
                    <>
                        <Circle size={24} />
                        <span>Отметить урок как пройденный</span>
                    </>
                )}
            </button>

            {isCompleted && (
                <p className="text-center text-sm text-[#22c55e]/60 animate-in fade-in duration-500">
                    Отлично! Переходи к следующему уроку →
                </p>
            )}
        </div>
    )
}

export default LessonComplete
