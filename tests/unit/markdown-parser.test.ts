import { describe, it, expect } from 'vitest'
import {
    parseMarkdown,
    extractLessons,
    extractVideoMetadata,
    extractModuleIntro,
    extractChecklist
} from '@/lib/markdown/markdown-parser'

describe('Markdown Parser', () => {
    describe('parseMarkdown', () => {
        it('should parse basic markdown to HTML', async () => {
            const markdown = '# Hello\n\nThis is **bold** text.'
            const result = await parseMarkdown(markdown)
            expect(result).toContain('<h1')
            expect(result).toContain('Hello')
            expect(result).toContain('<strong>bold</strong>')
        })

        it('should highlight code blocks', async () => {
            const markdown = '```bash\nls -la\n```'
            const result = await parseMarkdown(markdown)
            expect(result).toContain('<code')
            // Note: tags like <span class="hljs-built_in">ls</span> may be inserted
            expect(result).toContain('ls')
            expect(result).toContain('-la')
            expect(result).toMatch(/class="[^"]*language-bash[^"]*"/)
        })

        it('should support GFM (checklists)', async () => {
            const markdown = '- [ ] Todo'
            const result = await parseMarkdown(markdown)
            expect(result).toContain('type="checkbox"')
        })
    })

    describe('extractVideoMetadata', () => {
        it('should extract video metadata from custom block with url', () => {
            const markdown = '<!-- VIDEO -->\n```video\nfile: 01-01.mp4\nduration: 3 min\ncontent: Desc\nurl: https://youtube.com/watch?v=123\n```'
            const result = extractVideoMetadata(markdown)
            expect(result).toEqual({
                file: '01-01.mp4',
                duration: '3 min',
                content: 'Desc',
                url: 'https://youtube.com/watch?v=123'
            })
        })

        it('should extract metadata with only url', () => {
            const markdown = '<!-- VIDEO -->\n```video\nurl: https://youtu.be/abc\n```'
            const result = extractVideoMetadata(markdown)
            expect(result?.url).toBe('https://youtu.be/abc')
            expect(result?.file).toBe('')
        })

        it('should return null if no video block found', () => {
            const result = extractVideoMetadata('# Title')
            expect(result).toBeNull()
        })
    })

    describe('extractModuleIntro', () => {
        it('should extract title and description', () => {
            const markdown = '# Module 1\n\nIntro text\n\n## Урок 1.1'
            const result = extractModuleIntro(markdown)
            expect(result.title).toBe('Module 1')
            expect(result.description).toBe('Intro text')
        })
    })

    describe('extractLessons', () => {
        it('should extract lessons and clean content', () => {
            const markdown = `
# Module 1
Intro

## Урок 1.1: Lesson 1
Step 1
<!-- VIDEO -->
\`\`\`video
file: video.mp4
duration: 1 min
content: Video desc
\`\`\`

## Урок 1.2: Lesson 2
Step 2
      `
            const lessons = extractLessons(markdown, 1)
            expect(lessons).toHaveLength(2)
            expect(lessons[0].title).toBe('Lesson 1')
            // Video block should be removed from content
            expect(lessons[0].content).not.toContain('video.mp4')
            expect(lessons[0].content).toContain('Step 1')
            expect(lessons[0].videoMetadata?.file).toBe('video.mp4')

            expect(lessons[1].title).toBe('Lesson 2')
            expect(lessons[1].content).toBe('Step 2')
        })
    })

    describe('extractChecklist', () => {
        it('should extract items from checklist section', () => {
            const markdown = '## Чеклист модуля\n\n- [ ] Item 1\n- [ ] Item 2'
            const items = extractChecklist(markdown)
            expect(items).toEqual(['Item 1', 'Item 2'])
        })
    })
})
