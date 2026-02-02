import { render, screen, fireEvent, act } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import CodeBlock from '@/components/CodeBlock'

describe('CodeBlock', () => {
    const mockCode = 'console.log("hello")'
    const mockLanguage = 'javascript'

    it('renders code content', () => {
        render(<CodeBlock code={mockCode} language={mockLanguage} />)
        expect(screen.getByText(mockCode)).toBeInTheDocument()
    })

    it('renders the language badge', () => {
        render(<CodeBlock code={mockCode} language={mockLanguage} />)
        expect(screen.getByText(mockLanguage)).toBeInTheDocument()
    })

    it('copies code to clipboard when button is clicked', async () => {
        // Mock clipboard API
        const mockClipboard = {
            writeText: vi.fn().mockImplementation(() => Promise.resolve())
        }
        vi.stubGlobal('navigator', { clipboard: mockClipboard })

        render(<CodeBlock code={mockCode} language={mockLanguage} />)
        const copyButton = screen.getByRole('button', { name: /copy/i })

        await act(async () => {
            fireEvent.click(copyButton)
        })

        expect(mockClipboard.writeText).toHaveBeenCalledWith(mockCode)
        expect(screen.getByText(/copied/i)).toBeInTheDocument()
    })
})
