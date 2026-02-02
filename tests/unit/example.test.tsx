import { describe, it, expect } from 'vitest'

describe('Test Setup', () => {
    it('should run tests', () => {
        expect(true).toBe(true)
    })

    it('should have access to jest-dom matchers', () => {
        const element = document.createElement('div')
        element.textContent = 'Hello'
        expect(element).toHaveTextContent('Hello')
    })
})
