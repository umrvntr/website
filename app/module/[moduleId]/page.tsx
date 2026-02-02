import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, BookOpen, Clock, CheckCircle2 } from 'lucide-react'
import { loadCourseContent } from '@/lib/markdown/content-loader'

interface ModulePageProps {
    params: Promise<{
        moduleId: string
    }>
}

export default async function ModulePage({ params }: ModulePageProps) {
    const { moduleId } = await params
    const mId = parseInt(moduleId)

    const course = await loadCourseContent()
    const module = course.modules.find(m => m.id === mId)

    if (!module) {
        return notFound()
    }

    return (
        <div className="space-y-12">
            {/* Module Header */}
            <div className="relative p-10 rounded-3xl bg-[#141414] border border-[#262626] overflow-hidden">
                <div className="absolute top-0 right-0 p-12 text-9xl opacity-10 grayscale">{module.icon}</div>
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-widest text-[#3b82f6]">
                        Модуль {mId}
                    </div>
                    <h1 className="text-4xl lg:text-6xl font-extrabold text-[#fafafa] mb-6">
                        {module.title}
                    </h1>
                    <p className="text-xl text-[#a1a1a1] max-w-2xl leading-relaxed">
                        {module.description}
                    </p>
                </div>
            </div>

            {/* Lesson List */}
            <div>
                <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                    <BookOpen className="text-[#3b82f6]" /> Список уроков
                </h2>

                <div className="grid grid-cols-1 gap-4">
                    {module.lessons.map((lesson) => (
                        <Link
                            key={lesson.id}
                            href={`/module/${mId}/lesson/${lesson.lessonNumber}`}
                            className="group flex items-center gap-6 p-6 rounded-2xl bg-[#141414] border border-[#262626] hover:border-[#3b82f6]/50 transition-all"
                        >
                            <div className="w-12 h-12 rounded-xl bg-[#0a0a0a] border border-[#262626] flex items-center justify-center text-lg font-bold text-[#fafafa] group-hover:bg-[#3b82f6] transition-all">
                                {lesson.lessonNumber}
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-[#fafafa] group-hover:text-[#3b82f6] transition-colors">{lesson.title}</h3>
                                <div className="flex items-center gap-4 mt-1 text-xs text-[#a1a1a1]">
                                    <span className="flex items-center gap-1"><Clock size={12} /> ~10 мин</span>
                                    {lesson.videoMetadata && <span className="flex items-center gap-1">🎥 Видео</span>}
                                </div>
                            </div>
                            <ArrowRight className="text-[#262626] group-hover:text-[#3b82f6] transition-all" />
                        </Link>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#3b82f6]/20 to-transparent border border-[#3b82f6]/20 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <h3 className="text-xl font-bold mb-1">Готовы начать?</h3>
                    <p className="text-[#a1a1a1]">Первый урок модуля уже ждет вас.</p>
                </div>
                <Link
                    href={`/module/${mId}/lesson/1`}
                    className="px-8 py-3 bg-[#3b82f6] hover:bg-[#2563eb] text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/20"
                >
                    Начать обучение
                </Link>
            </div>
        </div>
    )
}

export async function generateStaticParams() {
    const course = await loadCourseContent()
    return course.modules.map(module => ({
        moduleId: module.id.toString()
    }))
}
