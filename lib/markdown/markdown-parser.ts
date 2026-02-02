import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeHighlight from 'rehype-highlight'
import rehypeStringify from 'rehype-stringify'
import type { VideoMetadata, Lesson } from '@/lib/types'

/**
 * Parse markdown to HTML with syntax highlighting and GFM support
 */
export async function parseMarkdown(markdown: string): Promise<string> {
    const result = await unified()
        .use(remarkParse)
        .use(remarkGfm)
        .use(remarkRehype, { allowDangerousHtml: true })
        .use(rehypeHighlight)
        .use(rehypeStringify, { allowDangerousHtml: true })
        .process(markdown)

    return result.toString()
}

/**
 * Extract video metadata from custom video block
 */
export function extractVideoMetadata(markdown: string): VideoMetadata | null {
    const videoBlockRegex = /<!--\s*VIDEO\s*-->\s*```video\s*\n([\s\S]*?)\n```/i
    const match = markdown.match(videoBlockRegex)

    if (!match) return null

    const lines = match[1].split('\n')
    const metadata: any = {}

    lines.forEach(line => {
        const [key, ...valueParts] = line.split(':')
        if (key && valueParts.length > 0) {
            metadata[key.trim()] = valueParts.join(':').trim()
        }
    })

    if (!metadata.file && !metadata.url) return null

    return {
        file: metadata.file || '',
        duration: metadata.duration || '0:00',
        content: metadata.content || '',
        url: metadata.url
    }
}

/**
 * Extract individual lessons from a module markdown file
 */
export function extractLessons(markdown: string, moduleId: number): Lesson[] {
    const lessons: Lesson[] = []
    // Use multiline flag and anchor to beginning of line for robustness
    const lessonRegex = /^##\s+Урок\s+\d+\.(\d+):?\s*(.*)$/gm
    const matches = Array.from(markdown.matchAll(lessonRegex))

    for (let i = 0; i < matches.length; i++) {
        const match = matches[i]
        const lessonNumber = parseInt(match[1])
        const title = match[2].trim()
        const startIndex = match.index!

        let endIndex: number
        if (i < matches.length - 1) {
            endIndex = matches[i + 1].index!
        } else {
            const checklistMatch = markdown.match(/##\s+Чеклист\s+модуля/i)
            endIndex = checklistMatch ? checklistMatch.index! : markdown.length
        }

        const rawLessonContent = markdown.substring(startIndex, endIndex).trim()
        // Remove the header line specifically
        const contentWithoutHeader = rawLessonContent.replace(/^##\s+Урок\s+\d+\.\d+:?.*$/m, '').trim()

        const videoMetadata = extractVideoMetadata(rawLessonContent)

        // Extract exercise from 🎯 Практическое задание section
        const exercise = extractExercise(rawLessonContent)

        // Remove exercise section from content
        const cleanedContent = contentWithoutHeader
            .replace(/<!--\s*VIDEO\s*-->\s*```video\s*\n[\s\S]*?\n```/i, '')
            .replace(/###\s*🎯\s*Практическое задание[\s\S]*?(?=\n###|\n---\n|$)/i, '')
            .trim()

        lessons.push({
            id: `${moduleId}-${lessonNumber}`,
            title,
            content: cleanedContent,
            videoMetadata: videoMetadata || undefined,
            exercise: exercise || undefined,
            moduleId,
            lessonNumber
        })
    }

    return lessons
}

/**
 * Extract practical exercise from lesson content
 */
export function extractExercise(markdown: string): string | null {
    const exerciseRegex = /###\s*🎯\s*Практическое задание\s*\n+([\s\S]*?)(?=\n###|\n---\n|$)/i
    const match = markdown.match(exerciseRegex)
    if (!match) return null
    return match[1].trim()
}

/**
 * Extract module title, description, and video metadata
 */
export function extractModuleIntro(markdown: string): { title: string, description: string, videoMetadata?: VideoMetadata } {
    const titleMatch = markdown.match(/^#\s+(.+)/)
    const title = titleMatch ? titleMatch[1].trim() : ''

    // Find the end of the intro (start of first lesson or checklist or divider)
    const firstLessonMatch = markdown.match(/##\s+Урок/)
    const checklistMatch = markdown.match(/##\s+Чеклист/)
    const dividerMatch = markdown.match(/\n---\n/)

    const possibleEnds = [
        firstLessonMatch ? firstLessonMatch.index! : markdown.length,
        checklistMatch ? checklistMatch.index! : markdown.length,
        dividerMatch ? dividerMatch.index! : markdown.length
    ]
    const introEnd = Math.min(...possibleEnds)

    const introSection = markdown.substring(0, introEnd)
    const description = introSection.replace(/^#\s+.+?(\n|$)/, '').replace(/<!--\s*VIDEO\s*-->\s*```video\s*\n[\s\S]*?\n```/i, '').trim()

    const videoMetadata = extractVideoMetadata(introSection)

    return { title, description, videoMetadata: videoMetadata || undefined }
}

/**
 * Extract checklist items
 */
export function extractChecklist(markdown: string): string[] {
    const checklistRegex = /##\s+Чеклист\s+модуля[\s\S]*?(?=\n##|\n---\n|$)/i
    const match = markdown.match(checklistRegex)
    if (!match) return []

    const checklistSection = match[0]
    const itemRegex = /-\s+\[\s*\]\s+(.+)/g
    const items: string[] = []
    let itemMatch
    while ((itemMatch = itemRegex.exec(checklistSection)) !== null) {
        items.push(itemMatch[1].trim())
    }
    return items
}
