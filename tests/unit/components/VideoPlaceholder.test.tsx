import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import VideoPlaceholder from '@/components/VideoPlaceholder'

describe('VideoPlaceholder', () => {
    const mockMetadata = {
        file: '01-01-registration.mp4',
        duration: '3-4 min',
        content: 'Регистрация на хостинге'
    }

    it('renders the placeholder message', () => {
        render(<VideoPlaceholder metadata={mockMetadata} />)
        expect(screen.getByText(/Видео скоро появится/i)).toBeInTheDocument()
    })

    it('renders video metadata correctly', () => {
        render(<VideoPlaceholder metadata={mockMetadata} />)
        expect(screen.getByText(mockMetadata.file, { exact: false })).toBeInTheDocument()
        expect(screen.getByText(mockMetadata.duration, { exact: false })).toBeInTheDocument()
        expect(screen.getByText(mockMetadata.content)).toBeInTheDocument()
    })

    it('renders the play icon', () => {
        render(<VideoPlaceholder metadata={mockMetadata} />)
        const playIcon = screen.getByText('▶️')
        expect(playIcon).toBeInTheDocument()
    })
})
