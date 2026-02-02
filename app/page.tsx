import Link from 'next/link'
import { Rocket, BookOpen, Shield, Github, ArrowRight, DollarSign } from 'lucide-react'
import { loadCourseContent } from '@/lib/markdown/content-loader'

export default async function Home() {
  const course = await loadCourseContent()

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative pt-10">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl opacity-50"></div>
        <div className="relative z-10">
          <Badge text="Гайд за 30 минут" />
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mt-6 mb-8 bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent">
            OpenClaw для <br />обычных людей
          </h1>
          <p className="text-xl text-[#a1a1a1] max-w-2xl leading-relaxed mb-6">
            AI-ассистент для обычных людей. Без подписки на ChatGPT.
            Начнём с самых основ — даже если ты никогда не открывал терминал.
          </p>
          <div className="flex items-center gap-4 mb-10">
            <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-sm font-medium">
              <DollarSign size={16} />
              <span>Всего $6/мес (только VPS)</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/module/0/lesson/1"
              className="px-8 py-4 bg-[#3b82f6] hover:bg-[#2563eb] text-white font-bold rounded-2xl transition-all shadow-lg shadow-blue-500/20 flex items-center gap-2 group"
            >
              Начать сейчас <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://github.com/openclaw/openclaw"
              target="_blank"
              className="px-8 py-4 bg-[#141414] border border-[#262626] hover:bg-[#1a1a1a] text-[#fafafa] font-bold rounded-2xl transition-all flex items-center gap-2"
            >
              <Github size={20} /> GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FeatureCard
          icon={<Shield className="text-green-500" />}
          title="Безопасно"
          description="Работает на отдельном VPS. Твои личные файлы полностью изолированы."
        />
        <FeatureCard
          icon={<DollarSign className="text-emerald-500" />}
          title="Бесплатный API"
          description="opencode.ai даёт бесплатный доступ к мощной модели gle-4.7."
        />
        <FeatureCard
          icon={<BookOpen className="text-purple-500" />}
          title="С нуля"
          description="Начинаем с основ — что такое терминал, SSH, VPS. Без предварительных знаний."
        />
      </section>

      {/* Modules Path */}
      <section>
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold">6 шагов к запуску</h2>
          <span className="text-sm text-[#a1a1a1]">{course.modules.length} модулей · {course.totalLessons} уроков</span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {course.modules.map((module, index) => (
            <Link
              key={module.id}
              href={`/module/${module.id}/lesson/1`}
              className="group flex items-center gap-6 p-6 rounded-3xl bg-[#141414] border border-[#262626] hover:border-[#3b82f6]/50 transition-all hover:translate-x-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#0a0a0a] border border-[#262626] flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                {module.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#3b82f6]">Шаг {index + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-[#fafafa] group-hover:text-[#3b82f6] transition-colors">{module.title}</h3>
                <p className="text-sm text-[#a1a1a1] mt-1 line-clamp-1">{module.description}</p>
              </div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-[#262626] group-hover:text-[#3b82f6] transition-all">
                <ArrowRight size={24} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Honest CTA */}
      <section className="p-8 rounded-3xl bg-gradient-to-br from-[#3b82f6]/10 to-transparent border border-[#3b82f6]/20">
        <h3 className="text-2xl font-bold mb-4">Для кого этот гайд?</h3>
        <div className="grid md:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-green-400 font-medium mb-2">✅ Подходит:</p>
            <ul className="space-y-1 text-[#a1a1a1]">
              <li>• Хочешь AI-ассистента дешевле ChatGPT Plus</li>
              <li>• Готов потратить час на настройку</li>
              <li>• Никогда не работал с терминалом (мы научим!)</li>
            </ul>
          </div>
          <div>
            <p className="text-red-400 font-medium mb-2">❌ Не подходит:</p>
            <ul className="space-y-1 text-[#a1a1a1]">
              <li>• "Хочу магию без усилий"</li>
              <li>• Не готов платить $6/мес за VPS</li>
              <li>• Достаточно обычного ChatGPT</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

function Badge({ text }: { text: string }) {
  return (
    <span className="px-3 py-1 bg-[#3b82f6]/10 border border-[#3b82f6]/20 text-[#3b82f6] text-xs font-bold uppercase tracking-widest rounded-full">
      {text}
    </span>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-3xl bg-[#141414] border border-[#262626] hover:bg-[#1a1a1a] transition-all">
      <div className="w-12 h-12 rounded-xl bg-[#0a0a0a] border border-[#262626] flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-3">{title}</h3>
      <p className="text-sm text-[#a1a1a1] leading-relaxed">{description}</p>
    </div>
  )
}
