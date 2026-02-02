import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

interface ProgressState {
    completedLessons: string[] // Array of IDs like "1-1", "1-2"
    checklistItems: Record<string, string[]> // moduleId -> array of completed item texts

    // Actions
    toggleLesson: (lessonId: string) => void
    toggleChecklistItem: (moduleId: number, item: string) => void
    isLessonCompleted: (lessonId: string) => boolean
    isChecklistItemCompleted: (moduleId: number, item: string) => boolean
    getModuleProgress: (moduleId: number, totalLessonsInModule: number) => number
}

export const useProgressStore = create<ProgressState>()(
    persist(
        (set, get) => ({
            completedLessons: [],
            checklistItems: {},

            toggleLesson: (lessonId) => {
                const { completedLessons } = get()
                if (completedLessons.includes(lessonId)) {
                    set({ completedLessons: completedLessons.filter(id => id !== lessonId) })
                } else {
                    set({ completedLessons: [...completedLessons, lessonId] })
                }
            },

            toggleChecklistItem: (moduleId, item) => {
                const { checklistItems } = get()
                const key = moduleId.toString()
                const moduleItems = checklistItems[key] || []

                if (moduleItems.includes(item)) {
                    set({
                        checklistItems: {
                            ...checklistItems,
                            [key]: moduleItems.filter(i => i !== item)
                        }
                    })
                } else {
                    set({
                        checklistItems: {
                            ...checklistItems,
                            [key]: [...moduleItems, item]
                        }
                    })
                }
            },

            isLessonCompleted: (lessonId) => {
                return get().completedLessons.includes(lessonId)
            },

            isChecklistItemCompleted: (moduleId, item) => {
                const moduleItems = get().checklistItems[moduleId.toString()] || []
                return moduleItems.includes(item)
            },

            getModuleProgress: (moduleId, totalLessonsInModule) => {
                const { completedLessons } = get()
                const completedInModule = completedLessons.filter(id => id.startsWith(`${moduleId}-`)).length

                if (totalLessonsInModule === 0) return 0
                return Math.round((completedInModule / totalLessonsInModule) * 100)
            }
        }),
        {
            name: 'openclaw-progress',
            storage: createJSONStorage(() => localStorage),
        }
    )
)
