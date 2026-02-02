import { describe, it, expect, beforeEach } from 'vitest'
import { useProgressStore } from '@/lib/store/progress-store'

describe('Progress Store', () => {
    beforeEach(() => {
        // Reset store before each test
        useProgressStore.setState({
            completedLessons: [],
            checklistItems: {}
        })
        localStorage.clear()
    })

    it('should toggle lesson completion', () => {
        const store = useProgressStore.getState()

        store.toggleLesson('1-1')
        expect(useProgressStore.getState().completedLessons).toContain('1-1')
        expect(useProgressStore.getState().isLessonCompleted('1-1')).toBe(true)

        store.toggleLesson('1-1')
        expect(useProgressStore.getState().completedLessons).not.toContain('1-1')
        expect(useProgressStore.getState().isLessonCompleted('1-1')).toBe(false)
    })

    it('should toggle checklist items', () => {
        const store = useProgressStore.getState()

        store.toggleChecklistItem(1, 'Task A')
        expect(useProgressStore.getState().isChecklistItemCompleted(1, 'Task A')).toBe(true)

        store.toggleChecklistItem(1, 'Task A')
        expect(useProgressStore.getState().isChecklistItemCompleted(1, 'Task A')).toBe(false)
    })

    it('should calculate module progress percentage', () => {
        const store = useProgressStore.getState()

        store.toggleLesson('1-1')
        store.toggleLesson('1-2')

        // Module 1, assume 4 total lessons
        const progress = store.getModuleProgress(1, 4)
        expect(progress).toBe(50) // 2/4 = 50%
    })

    it('should handle multiple modules', () => {
        const store = useProgressStore.getState()

        store.toggleLesson('1-1')
        store.toggleLesson('2-1')

        expect(store.getModuleProgress(1, 2)).toBe(50)
        expect(store.getModuleProgress(2, 2)).toBe(50)
    })
})
