import { render, screen, fireEvent, act } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import Checklist from '@/components/Checklist'
import { useProgressStore } from '@/lib/store/progress-store'

describe('Checklist', () => {
    const mockItems = ['Task 1', 'Task 2']
    const moduleId = 1

    beforeEach(() => {
        useProgressStore.setState({
            completedLessons: [],
            checklistItems: {}
        })
    })

    it('renders all items', () => {
        render(<Checklist moduleId={moduleId} items={mockItems} />)
        expect(screen.getByText('Task 1')).toBeInTheDocument()
        expect(screen.getByText('Task 2')).toBeInTheDocument()
    })

    it('toggles item completion when clicked', () => {
        render(<Checklist moduleId={moduleId} items={mockItems} />)
        const checkboxes = screen.getAllByRole('button') // My implementation uses a div with onClick, but I should check what role it has.
        // Actually, looking at my implementation, I didn't add a role="checkbox". 
        // I'll update the test or the component.

        fireEvent.click(screen.getByText('Task 1'))
        expect(useProgressStore.getState().isChecklistItemCompleted(moduleId, 'Task 1')).toBe(true)

        fireEvent.click(screen.getByText('Task 1'))
        expect(useProgressStore.getState().isChecklistItemCompleted(moduleId, 'Task 1')).toBe(false)
    })

    it('shows completion count', () => {
        render(<Checklist moduleId={moduleId} items={mockItems} />)
        expect(screen.getByText(/0 \/ 2/)).toBeInTheDocument()

        act(() => {
            useProgressStore.getState().toggleChecklistItem(moduleId, 'Task 1')
        })

        expect(screen.getByText(/1 \/ 2/)).toBeInTheDocument()
    })
})
