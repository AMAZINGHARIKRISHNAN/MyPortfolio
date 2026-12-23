import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { useT } from '../i18n'

const variants = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
}

// items: [{ image, title, issuer, dateLabel?, url? }]
export default function Carousel({ items, label, filePrefix = 'slide' }) {
  const t = useT()
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  // No autoplay for visitors whose OS asks for reduced motion; arrows and dots still work
  const reduceMotion = useReducedMotion()
  const autoplay = !paused && !reduceMotion
  const item = items[current]

  const go = (dir) => {
    setDirection(dir)
    setCurrent((prev) => (prev + dir + items.length) % items.length)
  }

  const goto = (index) => {
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
  }

  // Auto-play every 4 seconds; pauses on hover and while keyboard focus is inside
  useEffect(() => {
    if (!autoplay) return
    const id = setInterval(() => go(1), 4000)
    return () => clearInterval(id)
  }, [autoplay, current])

  // Preload the next slide so autoplay never shows a blank frame
  useEffect(() => {
    const img = new Image()
    img.src = items[(current + 1) % items.length].image
  }, [current, items])

  // Arrow keys work only when the carousel (or a control in it) has focus,
  // so they never hijack the rest of the page
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(-1)
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(1)
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="h-full flex flex-col rounded-xl border border-zinc-800 bg-[#0c0c0e] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
    >
      {/* window bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800 bg-zinc-900/60 flex-shrink-0">
        <span className="font-mono text-xs text-zinc-500">
          {filePrefix.toLowerCase()}-{current + 1}.png — {t.carousel.preview}
        </span>
        {autoplay && (
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse" />
            {t.carousel.auto}
          </span>
        )}
      </div>

      {/* image */}
      <div className="flex-1 min-h-0 relative overflow-hidden bg-black/40">
        <AnimatePresence custom={direction} mode="wait">
          <motion.img
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            src={item.image}
            alt={`${item.title} — ${item.issuer}`}
            decoding="async"
            className="absolute inset-0 w-full h-full object-contain p-3"
          />
        </AnimatePresence>
      </div>

      {/* caption: announced to screen readers when the slide changes by hand */}
      <div
        className="flex-shrink-0 flex items-start justify-between gap-4 px-4 py-3 border-t border-zinc-800"
        aria-live={autoplay ? 'off' : 'polite'}
      >
        <div className="min-w-0">
          <p className="font-mono font-bold text-zinc-100 text-sm truncate">{item.title}</p>
          <p className="text-xs text-zinc-500 mt-0.5 truncate">
            {item.issuer}
            {item.dateLabel && <> · {item.dateLabel}</>}
          </p>
        </div>
        {item.url && (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-1.5 font-mono text-xs text-lime-400 hover:text-lime-300 transition-colors mt-0.5"
          >
            {t.credentials.verify} <ExternalLink size={12} />
          </a>
        )}
      </div>

      {/* controls */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 py-3 border-t border-zinc-800">
        <button
          onClick={() => go(-1)}
          className="w-9 h-9 rounded-lg border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-lime-400 hover:border-lime-400/40 transition-colors"
          aria-label="Previous"
        >
          <ChevronLeft size={17} />
        </button>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-zinc-500 tabular-nums">
            {current + 1}/{items.length}
          </span>
          <div className="flex gap-1.5">
            {items.map((it, i) => (
              <button
                key={it.image}
                onClick={() => goto(i)}
                aria-label={it.title}
                aria-current={i === current}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === current ? 'w-5 bg-lime-400' : 'w-1.5 bg-zinc-700 hover:bg-zinc-500'
                }`}
              />
            ))}
          </div>
        </div>

        <button
          onClick={() => go(1)}
          className="w-9 h-9 rounded-lg border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-lime-400 hover:border-lime-400/40 transition-colors"
          aria-label="Next"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  )
}
