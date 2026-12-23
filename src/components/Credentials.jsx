import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Section from './Section'
import Carousel from './Carousel'
import { achievements, certifications } from '../data'
import { useLang, useT } from '../i18n'

const lists = { achievements, certifications }

export default function Credentials() {
  const t = useT()
  const { lang } = useLang()
  const [tab, setTab] = useState('achievements')

  // 'YYYY-MM' → "Jul 2026" / "2026年7月"
  const monthFmt = new Intl.DateTimeFormat(lang === 'ja' ? 'ja-JP' : 'en-US', {
    year: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
  const items = lists[tab].map((c) => ({
    ...c,
    title: t.credentials.titles[c.id] ?? c.title,
    dateLabel: c.date ? monthFmt.format(new Date(`${c.date}-01T00:00:00Z`)) : null,
  }))

  return (
    <Section id="credentials" cmd={t.credentials.cmds[tab]} title={t.credentials.title}>
      <div className="flex gap-2 mb-8 font-mono text-sm">
        {['achievements', 'certifications'].map((tabId) => (
          <button
            key={tabId}
            onClick={() => setTab(tabId)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              tab === tabId
                ? 'bg-lime-400 text-zinc-950 font-bold'
                : 'border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600'
            }`}
          >
            {t.credentials[tabId]} <span className="opacity-60">({lists[tabId].length})</span>
          </button>
        ))}
      </div>

      <div className="h-[440px] md:h-[580px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <Carousel items={items} label={t.credentials[tab]} filePrefix={t.credentials.filePrefix[tab]} />
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  )
}
