import { Command, Languages } from 'lucide-react'
import { useLang, useT } from '../i18n'

const ids = ['about', 'projects', 'experience', 'skills', 'credentials', 'contact']

export default function Nav({ onOpenPalette }) {
  const { lang, setLang } = useLang()
  const t = useT()

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-zinc-800/70 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-14 flex items-center justify-between gap-3">
        <a href="#top" className="font-mono text-sm text-zinc-100 font-bold">
          <span className="text-lime-400">~</span>/hari
        </a>

        <nav className="hidden md:flex items-center gap-4 lg:gap-6 font-mono text-[13px] text-zinc-400">
          {ids.map((id) => (
            <a key={id} href={`#${id}`} className="hover:text-lime-400 transition-colors">
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === 'en' ? 'ja' : 'en')}
            className="flex items-center gap-1.5 font-mono text-xs text-zinc-400 border border-zinc-700 rounded-lg px-3 py-1.5 hover:border-lime-400/60 hover:text-lime-400 transition-colors"
            aria-label={lang === 'en' ? '日本語に切り替え' : 'Switch to English'}
            title={lang === 'en' ? '日本語に切り替え' : 'Switch to English'}
          >
            <Languages size={12} />
            {lang === 'en' ? '日本語' : 'EN'}
          </button>

          <button
            onClick={onOpenPalette}
            className="flex items-center gap-2 font-mono text-xs text-zinc-400 border border-zinc-700 rounded-lg px-3 py-1.5 hover:border-lime-400/60 hover:text-lime-400 transition-colors"
            aria-label="Open command palette"
          >
            <Command size={12} />
            <span className="hidden sm:inline">ctrl k</span>
            <span className="sm:hidden">{t.nav.menu}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
