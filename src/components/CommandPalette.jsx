import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Hash, FileDown, Copy, Github, Linkedin, CornerDownLeft, Check } from 'lucide-react'
import { EMAIL, GITHUB, LINKEDIN } from '../data'
import { useT } from '../i18n'

const goto = (id) => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
}

const SECTIONS = ['about', 'projects', 'experience', 'skills', 'credentials', 'contact']

export default function CommandPalette({ open, setOpen }) {
  const t = useT()
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const [toast, setToast] = useState('')
  const inputRef = useRef(null)
  const returnFocus = useRef(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setToast(t.palette.copied)
    } catch {
      setToast(EMAIL) // clipboard blocked: at least show the address
    }
  }

  const actions = [
    ...SECTIONS.map((id) => ({ id, label: t.palette.goto[id], icon: Hash, run: () => goto(id) })),
    { id: 'cv', label: t.palette.cv, icon: FileDown, run: () => window.open(t.resume, '_blank') },
    { id: 'email', label: t.palette.email, icon: Copy, run: copyEmail },
    { id: 'github', label: t.palette.github, icon: Github, run: () => window.open(GITHUB, '_blank') },
    { id: 'linkedin', label: t.palette.linkedin, icon: Linkedin, run: () => window.open(LINKEDIN, '_blank') },
  ]

  const q = query.toLowerCase().trim()
  const results = actions.filter((a) => a.label.toLowerCase().includes(q) || a.id.includes(q))
  const optionId = (a) => `palette-opt-${a.id}`

  // Global shortcut
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setOpen])

  // Reset and focus the input on open; give focus back to where it was on close
  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement
      setQuery('')
      setIndex(0)
      setTimeout(() => inputRef.current?.focus(), 30)
    } else if (returnFocus.current) {
      returnFocus.current.focus?.({ preventScroll: true })
      returnFocus.current = null
    }
  }, [open])

  // Hide the toast after 2s
  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(''), 2000)
    return () => clearTimeout(id)
  }, [toast])

  const run = (action) => {
    setOpen(false)
    action.run()
  }

  const onInputKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => Math.min(i + 1, results.length - 1))
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => Math.max(i - 1, 0))
    }
    if (e.key === 'Enter' && results[index]) run(results[index])
  }

  // Keep Tab inside the dialog: the list is driven by the arrow keys from the input
  const onDialogKey = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      inputRef.current?.focus()
    }
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center px-4 pt-[18vh]"
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t.palette.label}
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.15 }}
              className="w-full max-w-lg rounded-xl border border-zinc-700 bg-[#0c0c0e] shadow-2xl overflow-hidden font-mono"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={onDialogKey}
            >
              <div className="flex items-center gap-2 px-4 border-b border-zinc-800">
                <span className="text-lime-400 text-sm" aria-hidden="true">$</span>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setIndex(0)
                  }}
                  onKeyDown={onInputKey}
                  placeholder={t.palette.placeholder}
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="palette-list"
                  aria-autocomplete="list"
                  aria-activedescendant={results[index] ? optionId(results[index]) : undefined}
                  className="w-full bg-transparent py-3.5 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none"
                />
              </div>

              <ul id="palette-list" role="listbox" className="max-h-72 overflow-y-auto py-2">
                {results.length === 0 && (
                  <li role="presentation" className="px-4 py-3 text-sm text-zinc-600">{t.palette.notFound} {query}</li>
                )}
                {results.map((a, i) => (
                  <li key={a.id} role="presentation">
                    <button
                      id={optionId(a)}
                      role="option"
                      aria-selected={i === index}
                      tabIndex={-1}
                      onClick={() => run(a)}
                      onMouseEnter={() => setIndex(i)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors ${
                        i === index ? 'bg-lime-400/10 text-lime-400' : 'text-zinc-400'
                      }`}
                    >
                      <a.icon size={14} className="flex-shrink-0" />
                      <span className="flex-1">{a.label}</span>
                      {i === index && <CornerDownLeft size={13} className="text-zinc-600" />}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="px-4 py-2 border-t border-zinc-800 text-[11px] text-zinc-600 flex gap-4">
                <span>{t.palette.hintNav}</span>
                <span>{t.palette.hintRun}</span>
                <span>{t.palette.hintClose}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirmation toast, e.g. after copying the email address */}
      <div role="status" aria-live="polite" className="fixed bottom-6 inset-x-0 z-50 flex justify-center pointer-events-none">
        <AnimatePresence>
          {toast && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-2 font-mono text-xs text-lime-400 bg-[#0c0c0e] border border-lime-400/30 rounded-lg px-4 py-2.5 shadow-2xl"
            >
              <Check size={13} /> {toast}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
