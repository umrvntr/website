import { describe, it, expect } from 'vitest'
import { loadCourseContent, getLesson } from '@/lib/markdown/content-loader'

describe('Content Loader', () => {
    it('should load all 9 modules', async () => {
        const course = await loadCourseContent()
        expect(course.modules).toHaveLength(9)

        // Check specific modules
        const m1 = course.modules.find(m => m.id === 1)
        expect(m1?.title).toContain('Арендуем сервер')
        expect(m1?.lessons).toHaveLength(3)

        const m5 = course.modules.find(m => m.id === 5)
        expect(m5?.title).toContain('Каналы')
        expect(m5?.lessons).toHaveLength(3)
        expect(m5?.icon).toBe('📱')

        const m9 = course.modules.find(m => m.id === 9)
        expect(m9?.title).toContain('Финал и Безопасность')
        expect(m9?.icon).toBe('🛡️')
    })

    it('should extract checklists from modules', async () => {
        const course = await loadCourseContent()
        const m1 = course.modules.find(m => m.id === 1)
        expect(m1?.checklist.length).toBeGreaterThan(0)
        expect(m1?.checklist).toContain('Зарегистрировался на хостинге')
    })

    it('should get a single lesson by ID', async () => {
        const lesson = await getLesson(1, 1) // Module 1, Lesson 1
        expect(lesson).not.toBeNull()
        expect(lesson?.title).toBe('Регистрация на хостинге')
        expect(lesson?.moduleId).toBe(1)
        expect(lesson?.lessonNumber).toBe(1)
    })

    it('should return null for non-existent lesson', async () => {
        const lesson = await getLesson(99, 1)
        expect(lesson).toBeNull()
    })

    it('should calculate total lessons across all modules', async () => {
        const course = await loadCourseContent()
        expect(course.totalLessons).toBe(33)
    })
})
