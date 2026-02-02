import Link from 'next/link'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ChevronLeft, ChevronRight, CheckCircle, Home } from 'lucide-react'
import { getLesson, loadCourseContent } from '@/lib/markdown/content-loader'
import VideoPlaceholder from '@/components/VideoPlaceholder'
import CodeBlock from '@/components/CodeBlock'
import Checklist from '@/components/Checklist'
import Navigation from '@/components/Navigation'
import LessonComplete from '@/components/LessonComplete'

interface LessonPageProps {
    params: Promise<{
        moduleId: string
        lessonNumber: string
    }>
}

export default async function LessonPage({ params }: LessonPageProps) {
    const { moduleId, lessonNumber } = await params

    const mId = parseInt(moduleId)
    const lNum = parseInt(lessonNumber)

    const lesson = await getLesson(mId, lNum)
    if (!lesson) {
        return notFound()
    }

    const course = await loadCourseContent()
    const module = course.modules.find(m => m.id === mId)!

    const isLastLesson = lNum === module.lessons.length

    // Navigation logic
    const prevLesson = lNum > 1 ? `/module/${mId}/lesson/${lNum - 1}` : null
    const nextLesson = lNum < module.lessons.length
        ? `/module/${mId}/lesson/${lNum + 1}`
        : (mId < course.modules.length ? `/module/${mId + 1}/lesson/1` : null)

    // Default exercise if not specified in content
    const defaultExercise = `Выполни действия из этого урока и убедись, что всё работает.`
    const exercise = lesson.exercise || defaultExercise

    return (
        <div className="max-w-4xl mx-auto">
            {/* Page Header / Breadcrumbs */}
            <div className="flex items-center gap-2 text-sm text-[#a1a1a1] mb-8">
                <Link href="/" className="hover:text-[#fafafa] flex items-center gap-1">
                    <Home size={14} /> Главная
                </Link>
                <ChevronRight size={14} />
                <span>Модуль {mId}</span>
                <ChevronRight size={14} />
                <span className="text-[#fafafa] font-medium">{lesson.title}</span>
            </div>

            {/* Lesson Heading */}
            <div className="mb-10">
                <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-[#fafafa] mb-4">
                    {lesson.title}
                </h1>
                <div className="flex items-center gap-4 text-sm text-[#a1a1a1]">
                    <span className="px-2 py-0.5 rounded bg-[#141414] border border-[#262626]">Урок {mId}.{lNum}</span>
                    <span>•</span>
                    <span>Модуль: {module.title}</span>
                </div>
            </div>

            {/* Markdown Content */}
            <div className="prose prose-invert prose-blue max-w-none 
        prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-12 prose-h2:mb-6
        prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-4
        prose-p:text-[#a1a1a1] prose-p:leading-relaxed prose-p:my-4
        prose-li:text-[#a1a1a1] prose-li:my-2
        prose-strong:text-[#fafafa] prose-strong:font-bold
        prose-code:text-[#3b82f6] prose-code:bg-[#3b82f6]/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none
        prose-blockquote:border-l-4 prose-blockquote:border-[#3b82f6] prose-blockquote:bg-[#141414] prose-blockquote:py-1 prose-blockquote:px-6 prose-blockquote:rounded-r-xl prose-blockquote:italic
      ">
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                        code({ node, inline, className, children, ...props }: any) {
                            const match = /language-(\w+)/.exec(className || '')
                            return !inline && match ? (
                                <CodeBlock
                                    code={String(children).replace(/\n$/, '')}
                                    language={match[1]}
                                />
                            ) : (
                                <code className={className} {...props}>
                                    {children}
                                </code>
                            )
                        },
                        // Custom styling for headers to ensure they match our design
                        h2: ({ children }) => <h2 className="text-2xl font-bold border-b border-[#262626] pb-2 mt-12 mb-6 text-[#fafafa]">{children}</h2>,
                        h3: ({ children }) => <h3 className="text-xl font-bold mt-8 mb-4 text-[#fafafa]">{children}</h3>,
                    }}
                >
                    {lesson.content}
                </ReactMarkdown>
            </div>

            {/* Practical Exercise & Completion Button */}
            <LessonComplete
                moduleId={mId}
                lessonNumber={lNum}
                exercise={exercise}
            />

            {/* Module Video (displayed on all lessons) */}
            {module.videoMetadata && (
                <VideoPlaceholder metadata={module.videoMetadata} />
            )}

            {/* Module Checklist (at the end of last lesson) */}
            {isLastLesson && module.checklist && module.checklist.length > 0 && (
                <Checklist moduleId={mId} items={module.checklist} />
            )}

            {/* Navigation Footer */}
            <div className="mt-20 pt-10 border-t border-[#262626] flex flex-wrap items-center justify-between gap-6">
                {prevLesson ? (
                    <Link
                        href={prevLesson}
                        className="flex items-center gap-3 group"
                    >
                        <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#262626] flex items-center justify-center group-hover:border-[#3b82f6]/50 transition-all">
                            <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
                        </div>
                        <div className="text-left">
                            <div className="text-[10px] uppercase tracking-widest text-[#a1a1a1]">Предыдущий урок</div>
                            <div className="text-sm font-bold text-[#fafafa] group-hover:text-[#3b82f6] transition-colors line-clamp-1">Назад</div>
                        </div>
                    </Link>
                ) : <div />}

                {nextLesson ? (
                    <Link
                        href={nextLesson}
                        className="flex items-center gap-3 text-right group ml-auto"
                    >
                        <div className="text-right">
                            <div className="text-[10px] uppercase tracking-widest text-[#a1a1a1]">Следующий урок</div>
                            <div className="text-sm font-bold text-[#fafafa] group-hover:text-[#3b82f6] transition-colors line-clamp-1">
                                {lNum < module.lessons.length ? 'Вперед' : 'Следующий модуль'}
                            </div>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-[#3b82f6]/10 border border-[#3b82f6]/20 flex items-center justify-center group-hover:bg-[#3b82f6] group-hover:text-white transition-all">
                            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                        </div>
                    </Link>
                ) : (
                    <Link
                        href="/"
                        className="flex items-center gap-3 group ml-auto"
                    >
                        <div className="text-right">
                            <div className="text-[10px] uppercase tracking-widest text-[#a1a1a1]">Курс завершен</div>
                            <div className="text-sm font-bold text-[#fafafa] group-hover:text-[#3b82f6] transition-colors">На главную</div>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-all">
                            <CheckCircle size={20} />
                        </div>
                    </Link>
                )}
            </div>
        </div>
    )
}

// Static generation
export async function generateStaticParams() {
    const course = await loadCourseContent()
    const params: { moduleId: string, lessonNumber: string }[] = []

    course.modules.forEach(module => {
        module.lessons.forEach(lesson => {
            params.push({
                moduleId: module.id.toString(),
                lessonNumber: lesson.lessonNumber.toString()
            })
        })
    })

    return params
}
