import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Navigation from '@/components/Navigation'
import { useProgressStore } from '@/lib/store/progress-store'

// Mock the course structure
const mockCourse = {
    modules: [
        {
            id: 1,
            title: 'Module 1',
            icon: '📦',
            lessons: [
                { id: '1-1', title: 'Lesson 1.1', lessonNumber: 1 },
                { id: '1-2', title: 'Lesson 1.2', lessonNumber: 2 }
            ]
        }
    ]
}

describe('Navigation', () => {
    it('renders module titles', () => {
        render(<Navigation course={mockCourse as any} activeModuleId={1} activeLessonNumber={1} />)
        expect(screen.getByText('Module 1')).toBeInTheDocument()
    })

    it('renders lesson links when module is expanded', () => {
        render(<Navigation course={mockCourse as any} activeModuleId={1} activeLessonNumber={1} />)
        expect(screen.getByText('Lesson 1.1')).toBeInTheDocument()
        expect(screen.getByText('Lesson 1.2')).toBeInTheDocument()
    })

    it('shows checkmarks for completed lessons', () => {
        useProgressStore.setState({ completedLessons: ['1-1'] })
        render(<Navigation course={mockCourse as any} activeModuleId={1} activeLessonNumber={1} />)

        // Check for a checkmark icon or similar indicator
        // In our implementation, we'll use a specific indicator for completion
        const checkIcon = screen.getByTestId('completed-1-1')
        expect(checkIcon).toBeInTheDocument()
    })
})
