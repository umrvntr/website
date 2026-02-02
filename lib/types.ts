// Core types for course content structure

export interface VideoMetadata {
    file: string
    duration: string
    content: string
    url?: string
}

export interface Lesson {
    id: string
    title: string
    content: string
    videoMetadata?: VideoMetadata
    exercise?: string
    moduleId: number
    lessonNumber: number
}

export interface Module {
    id: number
    title: string
    description: string
    icon: string
    videoMetadata?: VideoMetadata
    lessons: Lesson[]
    checklist: string[]
}

export interface CourseStructure {
    modules: Module[]
    totalLessons: number
}
