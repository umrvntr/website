import fs from 'fs'
import path from 'path'
import { extractLessons, extractModuleIntro, extractChecklist } from './markdown-parser'
import type { Module, CourseStructure, Lesson } from '@/lib/types'

const CONTENT_DIR = path.join(process.cwd(), 'content')

/**
 * Load all modules and lessons from the content directory
 */
export async function loadCourseContent(): Promise<CourseStructure> {
    const files = fs.readdirSync(CONTENT_DIR)
        .filter(f => f.match(/^\d\d-.+\.md$/))
        .sort()

    const modules: Module[] = []
    let totalLessons = 0

    for (const file of files) {
        const filePath = path.join(CONTENT_DIR, file)
        const content = fs.readFileSync(filePath, 'utf-8')

        // Extract module ID from filename (e.g., 01-server.md -> 1)
        const moduleIdMatch = file.match(/^(\d\d)-/)
        const moduleId = moduleIdMatch ? parseInt(moduleIdMatch[1]) : 0

        const intro = extractModuleIntro(content)
        const lessons = extractLessons(content, moduleId)
        const checklist = extractChecklist(content)

        // Icon mapping based on module ID
        const icons: Record<number, string> = {
            0: '📖',  // Basics
            1: '🖥️',  // VPS
            2: '🚀',  // OpenClaw
            3: '📱',  // Telegram
            4: '⚡',  // Tasks
            5: '🛡️'  // Security
        }

        modules.push({
            id: moduleId,
            title: intro.title || `Модуль ${moduleId}`,
            description: intro.description,
            icon: icons[moduleId] || '📚',
            videoMetadata: intro.videoMetadata,
            lessons,
            checklist
        })

        totalLessons += lessons.length
    }

    return {
        modules,
        totalLessons
    }
}

/**
 * Get a single lesson by module and lesson ID
 */
export async function getLesson(moduleId: number, lessonNumber: number): Promise<Lesson | null> {
    const course = await loadCourseContent()
    const module = course.modules.find(m => m.id === moduleId)
    if (!module) return null

    const lesson = module.lessons.find(l => l.lessonNumber === lessonNumber)
    return lesson || null
}
