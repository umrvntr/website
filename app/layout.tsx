import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import { loadCourseContent } from '@/lib/markdown/content-loader'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'OpenClaw для обычных людей',
  description: 'AI-ассистент за $6/мес. Бесплатный API через opencode.ai.',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const course = await loadCourseContent()

  return (
    <html lang="ru" className="scroll-smooth">
      <body className={`${inter.className} bg-[#0a0a0a] text-[#fafafa] antialiased`}>
        <div className="flex min-h-screen">
          {/* Navigation Sidebar */}
          <Navigation
            course={course}
            activeModuleId={0}
            activeLessonNumber={0}
          />

          {/* Main Content Area */}
          <main className="flex-1 lg:ml-72 min-h-screen flex flex-col pt-16 lg:pt-0">
            <div className="flex-1 w-full max-w-4xl mx-auto px-6 py-12 lg:px-12">
              {children}
            </div>

            {/* Simple Footer */}
            <footer className="w-full max-w-4xl mx-auto px-6 py-8 lg:px-12 border-t border-[#262626] text-sm text-[#a1a1a1]">
              <div className="flex justify-between items-center">
                <span>© 2026 OpenClaw Guide</span>
                <div className="flex gap-4">
                  <a href="https://github.com/openclaw/openclaw" className="hover:text-[#fafafa] transition-colors">GitHub</a>
                  <a href="https://opencode.ai" className="hover:text-[#fafafa] transition-colors">opencode.ai</a>
                </div>
              </div>
            </footer>
          </main>
        </div>
      </body>
    </html>
  )
}
