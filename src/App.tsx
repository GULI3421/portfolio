import { useState, useEffect, useLayoutEffect, useRef, createContext, useContext, type PropsWithChildren } from 'react'
import './App.css'
import { useTheme, useLang } from './hooks'
import { type Lang, type Translations } from './i18n'

/* ─── Context ───────────────────────────────────────────────────── */
interface AppCtx {
  t: Translations
  lang: Lang
  setLang: (l: Lang) => void
}
const Ctx = createContext<AppCtx>({} as AppCtx)
const useT = () => useContext(Ctx)

function Reveal({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  const [visible, setVisible] = useState(() =>
    typeof window === 'undefined' ||
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node || visible) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.12 })

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div ref={ref} className={`reveal${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  )
}

/* ─── Types ─────────────────────────────────────────────────────── */
interface Project {
  id: number
  emoji: string
  title: string
  subtitleKey: keyof Translations
  descKey: keyof Translations
  tags: string[]
  challengeKey: keyof Translations
  implKey: keyof Translations
  github: string
  demo: string | null
}

/* ─── Data ──────────────────────────────────────────────────────── */
const PROJECTS: Project[] = [
  {
    id: 1,
    emoji: '📚',
    title: 'LMS Project',
    subtitleKey: 'lmsSubtitle',
    descKey: 'lmsDescription',
    tags: ['React', 'Vite', 'TypeScript', 'Supabase', 'NestJS'],
    challengeKey: 'lmsChallenge',
    implKey: 'lmsImplementation',
    github: 'https://github.com/GULI3421/lms-project',
    demo: null,
  },
  {
    id: 2,
    emoji: '🌡️',
    title: 'HeatFlow',
    subtitleKey: 'hfSubtitle',
    descKey: 'hfDescription',
    tags: ['React', 'Appwrite', 'Vercel', 'TypeScript'],
    challengeKey: 'hfChallenge',
    implKey: 'hfImplementation',
    github: 'https://github.com/GULI3421',
    demo: 'https://vercel.com',
  },
]

const SKILLS_DATA = [
  {
    catKey: 'skillsCatFrontend' as keyof Translations,
    icon: '⚛️',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Vite', 'Tailwind CSS'],
  },
  {
    catKey: 'skillsCatBackend' as keyof Translations,
    icon: '🗄️',
    items: ['NestJS', 'Supabase', 'Appwrite', 'MongoDB Atlas'],
  },
  {
    catKey: 'skillsCatTools' as keyof Translations,
    icon: '🛠️',
    items: ['Git', 'GitHub', 'Vercel', 'Figma'],
  },
]

const FILTER_TAGS_STATIC = ['React', 'TypeScript', 'Supabase', 'Appwrite', 'NestJS', 'Vercel']

/* ─── Icons ─────────────────────────────────────────────────────── */
const IconGitHub = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
)

const IconExternal = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
)

const IconCopy = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>
)

const IconDownload = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <path d="m7 10 5 5 5-5"/>
    <path d="M12 15V3"/>
  </svg>
)

const IconChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6"/>
  </svg>
)

const IconSend = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/>
    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
)

const IconCheck = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

const IconSun = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
)

const IconMoon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
)

/* ─── Nav controls: theme + lang ───────────────────────────────── */
function NavControls({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) {
  const { lang, setLang } = useT()
  const langs: Lang[] = ['ky', 'ru', 'en']
  const labels: Record<Lang, string> = { ky: 'КЫР', ru: 'РУС', en: 'ENG' }

  return (
    <div className="nav-controls">
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        title={theme === 'light' ? 'Dark mode' : 'Light mode'}
      >
        {theme === 'light' ? <IconMoon /> : <IconSun />}
      </button>
      <div className="lang-switcher" role="group" aria-label="Language">
        {langs.map(l => (
          <button
            key={l}
            className={`lang-btn${lang === l ? ' active' : ''}`}
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
          >
            {labels[l]}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ─── Nav ───────────────────────────────────────────────────────── */
function Nav({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) {
  const { t } = useT()
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: '#projects', label: t.navProjects },
    { href: '#skills',   label: t.navSkills },
    { href: '#about',    label: t.navAbout },
    { href: '#contact',  label: t.navContact },
  ]

  return (
    <nav className="nav">
      <div className="container">
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            Гульназ <span>Орозгелдиева</span>
          </a>

          {/* Desktop links */}
          <ul className="nav-links">
            {links.map(l => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
            <li>
              <a href="https://t.me/gulidev" target="_blank" rel="noopener noreferrer" className="nav-cta">
                {t.navCta}
              </a>
            </li>
          </ul>

          {/* Desktop controls */}
          <NavControls theme={theme} toggleTheme={toggleTheme} />

          {/* Mobile burger */}
          <button
            className="nav-burger"
            aria-label={menuOpen ? 'Закрыть' : 'Меню'}
            onClick={() => setMenuOpen(o => !o)}
          >
            <span className={menuOpen ? 'open-span' : ''} style={{
              display: 'flex', flexDirection: 'column', gap: 5
            }}>
              <span style={{
                display: 'block', width: 20, height: 2, background: 'var(--heading)',
                borderRadius: 2, transition: 'transform .3s, opacity .3s',
                transform: menuOpen ? 'translateY(7px) rotate(45deg)' : 'none',
              }}/>
              <span style={{
                display: 'block', width: 20, height: 2, background: 'var(--heading)',
                borderRadius: 2, transition: 'opacity .3s',
                opacity: menuOpen ? 0 : 1,
              }}/>
              <span style={{
                display: 'block', width: 20, height: 2, background: 'var(--heading)',
                borderRadius: 2, transition: 'transform .3s, opacity .3s',
                transform: menuOpen ? 'translateY(-7px) rotate(-45deg)' : 'none',
              }}/>
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`nav-mobile${menuOpen ? ' open' : ''}`}>
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
        ))}
        <a
          href="https://t.me/gulidev"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
          style={{ color: 'var(--accent)' }}
        >
          {t.navMobileCta}
        </a>
        <div className="nav-mobile-controls">
          <NavControls theme={theme} toggleTheme={toggleTheme} />
        </div>
      </div>
    </nav>
  )
}

function ResumeDropdown() {
  const { t } = useT()
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !dropdownRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div className="resume-dropdown" ref={dropdownRef}>
      <button
        className="resume-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="hero-resume-menu"
        onClick={() => setOpen(value => !value)}
      >
        <IconDownload />
        {t.heroResumeLabel}
        <IconChevronDown />
      </button>
      {open && (
        <div className="resume-menu" id="hero-resume-menu" aria-label={t.heroResumeLabel}>
          <a href="/cv-ru.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <span className="resume-menu-code">RU</span>
            <span>{t.heroResumeRu}</span>
            <IconExternal />
          </a>
          <a href="/cv-en.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <span className="resume-menu-code">EN</span>
            <span>{t.heroResumeEn}</span>
            <IconExternal />
          </a>
        </div>
      )}
    </div>
  )
}

function CodeLine({ number, indented = false, children }: PropsWithChildren<{ number: number; indented?: boolean }>) {
  return (
    <div className={`code-line${indented ? ' indented' : ''}`}>
      <span className="code-line-number">{String(number).padStart(2, '0')}</span>
      <code>{children}</code>
    </div>
  )
}

type CodeTab = 'profile' | 'stack'
type CopyStatus = 'idle' | 'copied' | 'error'

function CodeCard() {
  const { t } = useT()
  const [activeTab, setActiveTab] = useState<CodeTab>('profile')
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')
  const pointerBounds = useRef<DOMRect | null>(null)
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current)
  }, [])

  const handlePointerEnter = (event: React.PointerEvent<HTMLElement>) => {
    if (
      event.pointerType === 'touch' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    pointerBounds.current = event.currentTarget.getBoundingClientRect()
    event.currentTarget.classList.add('is-spotlit')
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const bounds = pointerBounds.current
    if (!bounds || event.pointerType === 'touch') return

    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width))
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height))
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 5}deg`)
    event.currentTarget.style.setProperty('--spot-x', `${x * 100}%`)
    event.currentTarget.style.setProperty('--spot-y', `${y * 100}%`)
  }

  const handlePointerLeave = (event: React.PointerEvent<HTMLElement>) => {
    pointerBounds.current = null
    event.currentTarget.classList.remove('is-spotlit')
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const nextTab = activeTab === 'profile' ? 'stack' : 'profile'
    setActiveTab(nextTab)
    document.getElementById(`editor-tab-${nextTab}`)?.focus()
  }

  const copyContact = async () => {
    if (copyTimer.current) clearTimeout(copyTimer.current)

    try {
      await navigator.clipboard.writeText('@gulidev')
      setCopyStatus('copied')
    } catch (error) {
      console.error('Unable to copy the Telegram contact', error)
      setCopyStatus('error')
    }

    copyTimer.current = setTimeout(() => setCopyStatus('idle'), 2200)
  }

  return (
    <article
      className="code-card"
      aria-label="gulnaz.config.ts"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <header className="code-card-header">
        <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
        <span className="code-window-title">gulnaz.config.ts</span>
        <span className="code-window-status"><i />{t.editorWindowStatus}</span>
      </header>

      <div className="code-tabs" role="tablist" aria-label={t.editorTabsLabel}>
        <button
          id="editor-tab-profile"
          className={activeTab === 'profile' ? 'active' : ''}
          type="button"
          role="tab"
          aria-selected={activeTab === 'profile'}
          aria-controls="editor-panel"
          tabIndex={activeTab === 'profile' ? 0 : -1}
          onClick={() => setActiveTab('profile')}
          onKeyDown={handleTabKeyDown}
        >
          profile.ts
        </button>
        <button
          id="editor-tab-stack"
          className={activeTab === 'stack' ? 'active' : ''}
          type="button"
          role="tab"
          aria-selected={activeTab === 'stack'}
          aria-controls="editor-panel"
          tabIndex={activeTab === 'stack' ? 0 : -1}
          onClick={() => setActiveTab('stack')}
          onKeyDown={handleTabKeyDown}
        >
          stack.ts
        </button>
      </div>

      <div
        className="code-editor"
        id="editor-panel"
        role="tabpanel"
        aria-labelledby={`editor-tab-${activeTab}`}
        tabIndex={0}
      >
        {activeTab === 'profile' ? (
          <div className="code-lines">
            <CodeLine number={1}><span className="code-keyword">export const</span> <span className="code-variable">profile</span> = {'{'}</CodeLine>
            <CodeLine number={2} indented><span className="code-property">name</span>: <span className="code-string">{`"${t.editorFullName}"`}</span>,</CodeLine>
            <CodeLine number={3} indented><span className="code-property">role</span>: <span className="code-string">{`"${t.editorRoleValue}"`}</span>,</CodeLine>
            <CodeLine number={4} indented><span className="code-property">location</span>: <span className="code-string">{`"${t.heroMetaLocation}"`}</span>,</CodeLine>
            <CodeLine number={5} indented><span className="code-property">focus</span>: <span className="code-string">"React + TypeScript"</span>,</CodeLine>
            <CodeLine number={6} indented><span className="code-property">status</span>: <span className="code-string">{`"${t.heroMetaOpen}"`}</span></CodeLine>
            <CodeLine number={7}>{'}'} <span className="code-keyword">as const</span>;</CodeLine>
          </div>
        ) : (
          <div className="code-lines">
            <CodeLine number={1}><span className="code-keyword">export const</span> <span className="code-variable">stack</span> = {'{'}</CodeLine>
            <CodeLine number={2} indented><span className="code-property">frontend</span>: [<span className="code-string">"React"</span>, <span className="code-string">"TypeScript"</span>, <span className="code-string">"Vite"</span>],</CodeLine>
            <CodeLine number={3} indented><span className="code-property">backend</span>: [<span className="code-string">"Supabase"</span>, <span className="code-string">"Appwrite"</span>, <span className="code-string">"NestJS"</span>],</CodeLine>
            <CodeLine number={4} indented><span className="code-property">deploy</span>: [<span className="code-string">"GitHub"</span>, <span className="code-string">"Vercel"</span>],</CodeLine>
            <CodeLine number={5} indented><span className="code-property">focus</span>: <span className="code-string">{`"${t.editorStackFocus}"`}</span></CodeLine>
            <CodeLine number={6}>{'}'} <span className="code-keyword">as const</span>;</CodeLine>
          </div>
        )}
      </div>

      <footer className="code-card-footer">
        <span className="code-footer-path"><span>~/</span>portfolio</span>
        <button
          className={`code-copy${copyStatus === 'copied' ? ' copied' : ''}`}
          type="button"
          onClick={copyContact}
          aria-label={
            copyStatus === 'copied'
              ? t.heroContactCopied
              : copyStatus === 'error'
                ? t.toastCopyFailed
                : t.heroContactCopy
          }
          title={copyStatus === 'error' ? t.toastCopyFailed : undefined}
        >
          {copyStatus === 'copied' ? <IconCheck /> : <IconCopy />}
          {copyStatus === 'copied'
            ? t.heroContactCopied
            : copyStatus === 'error'
              ? t.toastCopyFailed
              : t.heroContactCopy}
        </button>
      </footer>
    </article>
  )
}

/* ─── Hero ──────────────────────────────────────────────────────── */
function Hero() {
  const { t } = useT()
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="hero-badge">{t.heroBadge}</div>
        <h1>
          {t.heroGreeting}{' '}
          <span className="accent">{t.heroName}</span>
        </h1>
        <p className="hero-sub">{t.heroSub}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">{t.heroBtn1}</a>
          <ResumeDropdown />
        </div>
      </div>
      <CodeCard />
    </section>
  )
}

/* ─── Projects ──────────────────────────────────────────────────── */
function Projects() {
  const { t } = useT()
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const filterRowRef = useRef<HTMLDivElement>(null)
  const activeFilterRef = useRef<HTMLButtonElement>(null)
  const filterIndicatorRef = useRef<HTMLSpanElement>(null)
  const projectsGridRef = useRef<HTMLDivElement>(null)
  const previousRects = useRef(new Map<number, DOMRect>())

  const filters = [
    { value: 'all', label: t.filterAll },
    ...FILTER_TAGS_STATIC.map(tag => ({ value: tag, label: tag })),
  ]

  const filtered = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.includes(activeFilter))

  useLayoutEffect(() => {
    const row = filterRowRef.current
    const button = activeFilterRef.current
    const indicator = filterIndicatorRef.current
    if (!row || !button || !indicator) return

    const updateIndicator = () => {
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = button
      indicator.style.width = `${offsetWidth}px`
      indicator.style.height = `${offsetHeight}px`
      indicator.style.transform = `translate3d(${offsetLeft}px, ${offsetTop}px, 0)`
    }

    updateIndicator()
    const resizeObserver = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(updateIndicator)
    resizeObserver?.observe(row)
    resizeObserver?.observe(button)
    window.addEventListener('resize', updateIndicator)

    return () => {
      resizeObserver?.disconnect()
      window.removeEventListener('resize', updateIndicator)
    }
  }, [activeFilter, t.filterAll])

  useLayoutEffect(() => {
    const grid = projectsGridRef.current
    if (!grid || previousRects.current.size === 0) return

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.project-card[data-project-id]'))
    const movements = cards.flatMap(card => {
      const id = Number(card.dataset.projectId)
      const previous = previousRects.current.get(id)
      if (!previous) return []

      const current = card.getBoundingClientRect()
      return [{ card, x: previous.left - current.left, y: previous.top - current.top }]
    })
    previousRects.current.clear()

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    for (const { card, x, y } of movements) {
      if (Math.abs(x) < 1 && Math.abs(y) < 1) continue
      card.animate(
        [
          { transform: `translate(${x}px, ${y}px)` },
          { transform: 'translate(0, 0)' },
        ],
        { duration: 300, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
      )
    }
  }, [activeFilter])

  const changeFilter = (filter: string) => {
    if (filter === activeFilter) return

    const grid = projectsGridRef.current
    previousRects.current.clear()
    if (grid) {
      grid.querySelectorAll<HTMLElement>('.project-card[data-project-id]').forEach(card => {
        previousRects.current.set(
          Number(card.dataset.projectId),
          card.getBoundingClientRect(),
        )
      })
    }
    setActiveFilter(filter)
  }

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-label">{t.projectsLabel}</div>
        <h2 className="section-title">{t.projectsTitle}</h2>
        <p className="section-desc">{t.projectsDesc}</p>

        <div className="filter-row" ref={filterRowRef}>
          <span ref={filterIndicatorRef} className="filter-indicator" aria-hidden="true" />
          {filters.map(filter => (
            <button
              key={filter.value}
              ref={node => {
                if (activeFilter === filter.value) activeFilterRef.current = node
              }}
              className={`filter-btn${activeFilter === filter.value ? ' active' : ''}`}
              onClick={() => changeFilter(filter.value)}
              aria-pressed={activeFilter === filter.value}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <Reveal>
          <div className="projects-grid" ref={projectsGridRef}>
            {filtered.map(project => (
              <div
                key={project.id}
                className="project-card"
                data-project-id={project.id}
                onClick={() => setSelectedProject(project)}
                tabIndex={0}
                role="button"
                onKeyDown={e => e.key === 'Enter' && setSelectedProject(project)}
              >
                <div className="project-icon">{project.emoji}</div>
                <div>
                  <div className="project-title">{project.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--accent-2)', marginTop: 2, fontWeight: 500 }}>
                    {t[project.subtitleKey]}
                  </div>
                </div>
                <p className="project-desc">{t[project.descKey]}</p>
                <div className="project-tags">
                  {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
                <div className="project-links" onClick={e => e.stopPropagation()}>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                    <IconGitHub />GitHub
                  </a>
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link demo">
                      <IconExternal />Live Demo
                    </a>
                  )}
                  <button
                    className="project-link"
                    onClick={e => { e.stopPropagation(); setSelectedProject(project) }}
                  >
                    {t.projectMoreBtn}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  )
}

/* ─── Project Modal ─────────────────────────────────────────────── */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useT()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="modal-overlay"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      role="dialog"
      aria-modal
    >
      <div className="modal">
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        <div className="modal-icon">{project.emoji}</div>
        <div className="modal-title">{project.title}</div>
        <div className="modal-subtitle">{t[project.subtitleKey]}</div>
        <div className="modal-tags">
          {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
        </div>
        <div className="modal-section-title">{t.modalChallenge}</div>
        <p className="modal-text">{t[project.challengeKey]}</p>
        <div className="modal-section-title">{t.modalImplementation}</div>
        <p className="modal-text">{t[project.implKey]}</p>
        <div className="modal-links">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ fontSize: 14 }}>
            <IconGitHub />{t.modalOpenGithub}
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: 14 }}>
              <IconExternal />Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─── Skills ────────────────────────────────────────────────────── */
function Skills() {
  const { t } = useT()
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-label">{t.skillsLabel}</div>
        <h2 className="section-title">{t.skillsTitle}</h2>
        <p className="section-desc">{t.skillsDesc}</p>
        <Reveal>
          <div className="skills-grid">
            {SKILLS_DATA.map(group => (
              <div key={group.catKey} className="skill-group">
                <div className="skill-group-title">
                  <span>{group.icon}</span>
                  {t[group.catKey]}
                </div>
                <div className="skill-pills">
                  {group.items.map(skill => (
                    <span key={skill} className="skill-pill">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── About ─────────────────────────────────────────────────────── */
function About() {
  const { t } = useT()
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-label">{t.aboutLabel}</div>
        <h2 className="section-title">{t.aboutTitle}</h2>
        <Reveal>
          <div className="about-wrap">
            <div className="about-text">
              <p dangerouslySetInnerHTML={{ __html: t.aboutP1 }} />
              <p dangerouslySetInnerHTML={{ __html: t.aboutP2 }} />
              <p dangerouslySetInnerHTML={{ __html: t.aboutP3 }} />
            </div>
            <div className="about-highlights">
              {[
                { icon: '🚀', title: t.highlight1Title, desc: t.highlight1Desc },
                { icon: '🎨', title: t.highlight2Title, desc: t.highlight2Desc },
                { icon: '📐', title: t.highlight3Title, desc: t.highlight3Desc },
              ].map(h => (
                <div key={h.title} className="highlight-card">
                  <div className="highlight-icon">{h.icon}</div>
                  <div>
                    <div className="highlight-title">{h.title}</div>
                    <div className="highlight-desc">{h.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Contact ───────────────────────────────────────────────────── */
function Contact() {
  const { t } = useT()
  const [toast, setToast] = useState('')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [submitError, setSubmitError] = useState<'config' | 'request' | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showToast = (msg: string) => {
    setToast(msg)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast(`${label} ${t.toastCopied}`)
    } catch (error) {
      console.error('Unable to copy contact to clipboard', error)
      showToast(t.toastCopyFailed)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
    if (!accessKey) {
      setSubmitError('config')
      return
    }

    setSending(true)
    setSubmitError(null)

    try {
      const name = form.name.trim()
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email: form.email.trim(),
          message: form.message.trim(),
          subject: t.formSubject.replace('{name}', name),
        }),
      })
      const result: unknown = await response.json()
      const succeeded =
        typeof result === 'object' &&
        result !== null &&
        'success' in result &&
        result.success === true

      if (!response.ok || !succeeded) {
        throw new Error(`Web3Forms request failed (${response.status})`)
      }

      setSent(true)
      setForm({ name: '', email: '', message: '' })
    } catch (error) {
      console.error('Unable to send contact form message via Web3Forms', error)
      setSubmitError('request')
    } finally {
      setSending(false)
    }
  }

  const updateFormField = (field: keyof typeof form, value: string) => {
    setForm(current => ({ ...current, [field]: value }))
    setSubmitError(null)
  }

  const contacts = [
    { icon: '✈️', label: 'Telegram', value: '@gulidev',          href: 'https://t.me/gulidev',         copyText: '@gulidev' },
    { icon: '🐙', label: 'GitHub',   value: 'GULI3421',           href: 'https://github.com/GULI3421',  copyText: 'https://github.com/GULI3421' },
    { icon: '📍', label: t.navContact === 'Контакты' ? 'Локация' : t.navContact === 'Contact' ? 'Location' : 'Жайгашуу',
      value: t.contactLocationValue, href: null, copyText: t.contactLocationValue },
  ]

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-label">{t.contactLabel}</div>
        <h2 className="section-title">{t.contactTitle}</h2>
        <p className="section-desc">{t.contactDesc}</p>

        <Reveal>
          <div className="contact-wrap">
            <div className="contact-links">
            {contacts.map(c => (
              <div key={c.label} className="contact-row">
                {c.href ? (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="contact-item">
                    <div className="contact-icon">{c.icon}</div>
                    <div>
                      <div className="contact-label">{c.label}</div>
                      <div className="contact-value">{c.value}</div>
                    </div>
                    <span className="contact-action"><IconExternal /></span>
                  </a>
                ) : (
                  <div className="contact-item contact-static">
                    <div className="contact-icon">{c.icon}</div>
                    <div>
                      <div className="contact-label">{c.label}</div>
                      <div className="contact-value">{c.value}</div>
                    </div>
                  </div>
                )}
                <button
                  className="contact-copy"
                  type="button"
                  onClick={() => copy(c.copyText, c.label)}
                  aria-label={`${t.contactCopy} ${c.label}`}
                  title={`${t.contactCopy} ${c.label}`}
                >
                  <IconCopy />
                </button>
              </div>
            ))}
            <div style={{
              background: 'var(--bg-card)', border: '1px solid var(--accent-border)',
              borderRadius: 12, padding: '14px 18px', display: 'flex',
              alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--accent-2)',
            }}>
              <span style={{ fontSize: 18 }}>💬</span>
              {t.contactHint}
            </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} aria-busy={sending}>
              <h3>{t.formTitle}</h3>
              {sent ? (
                <div className="form-success" role="status"><IconCheck />{t.formSuccess}</div>
              ) : (
                <>
                  <div className="form-group">
                    <label htmlFor="cf-name">{t.formName}</label>
                    <input id="cf-name" className="form-input" type="text"
                      placeholder={t.formNamePlaceholder} value={form.name}
                      onChange={e => updateFormField('name', e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cf-email">{t.formEmail}</label>
                    <input id="cf-email" className="form-input" type="email"
                      placeholder={t.formEmailPlaceholder} value={form.email}
                      onChange={e => updateFormField('email', e.target.value)} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cf-msg">{t.formMessage}</label>
                    <textarea id="cf-msg" className="form-textarea"
                      placeholder={t.formMessagePlaceholder}
                      value={form.message}
                      onChange={e => updateFormField('message', e.target.value)} required />
                  </div>
                  {submitError && (
                    <div className="form-error" role="alert">
                      <span className="form-error-icon" aria-hidden="true">!</span>
                      {submitError === 'config' ? t.formConfigError : t.formError}
                    </div>
                  )}
                  <button className="form-submit" type="submit" disabled={sending} aria-live="polite">
                    {sending ? (
                      <><span className="form-spinner" aria-hidden="true" />{t.formSending}</>
                    ) : (
                      <><IconSend />{t.formSend}</>
                    )}
                  </button>
                </>
              )}
            </form>
          </div>
        </Reveal>
      </div>

      {toast && (
        <div className="toast" role="status" aria-live="polite"><IconCheck />{toast}</div>
      )}
    </section>
  )
}

/* ─── Footer ────────────────────────────────────────────────────── */
function Footer() {
  const { t } = useT()
  return (
    <footer className="footer">
      <div className="container">
        <p>
          {t.footerMade}{' '}
          <a href="https://github.com/GULI3421" target="_blank" rel="noopener noreferrer">
            Гульназ Орозгелдиева
          </a>{' '}
          · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}

/* ─── App ───────────────────────────────────────────────────────── */
export default function App() {
  const [theme, toggleTheme] = useTheme()
  const [lang, setLang, t] = useLang()

  return (
    <Ctx.Provider value={{ t, lang, setLang }}>
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <main>
        <div className="container">
          <Hero />
        </div>
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </Ctx.Provider>
  )
}
