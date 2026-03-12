import { useMemo, useState } from 'react'

const MODULES = [
  'Software Engineering',
  'Project Management',
  'Data Mining and Warehousing',
  'OOP',
  'Data Structure and Algorithm',
]

/* Unique candy-pastel theme per module */
const MODULE_THEME = {
  'Software Engineering': {
    border: 'border-pink-300/60',
    activeBg: 'bg-pink-300',
    glow: 'shadow-[0_0_32px_rgba(249,168,212,0.6)]',
    noteBorder: 'border-pink-300/50',
    noteGlow: 'shadow-[0_0_28px_rgba(249,168,212,0.2)]',
    noteRing: 'focus:ring-pink-300/50',
    buttonBg: 'bg-pink-300',
    buttonText: 'text-slate-900',
    buttonRing: 'focus-visible:ring-pink-300',
    cardAccent: 'border-t-pink-300/50',
  },
  'Project Management': {
    border: 'border-cyan-300/60',
    activeBg: 'bg-cyan-300',
    glow: 'shadow-[0_0_32px_rgba(103,232,249,0.6)]',
    noteBorder: 'border-cyan-300/50',
    noteGlow: 'shadow-[0_0_28px_rgba(103,232,249,0.2)]',
    noteRing: 'focus:ring-cyan-300/50',
    buttonBg: 'bg-cyan-300',
    buttonText: 'text-slate-900',
    buttonRing: 'focus-visible:ring-cyan-300',
    cardAccent: 'border-t-cyan-300/50',
  },
  'Data Mining and Warehousing': {
    border: 'border-violet-300/60',
    activeBg: 'bg-violet-300',
    glow: 'shadow-[0_0_32px_rgba(196,181,253,0.6)]',
    noteBorder: 'border-violet-300/50',
    noteGlow: 'shadow-[0_0_28px_rgba(196,181,253,0.2)]',
    noteRing: 'focus:ring-violet-300/50',
    buttonBg: 'bg-violet-300',
    buttonText: 'text-slate-900',
    buttonRing: 'focus-visible:ring-violet-300',
    cardAccent: 'border-t-violet-300/50',
  },
  OOP: {
    border: 'border-amber-200/70',
    activeBg: 'bg-amber-200',
    glow: 'shadow-[0_0_32px_rgba(253,230,138,0.6)]',
    noteBorder: 'border-amber-200/50',
    noteGlow: 'shadow-[0_0_28px_rgba(253,230,138,0.2)]',
    noteRing: 'focus:ring-amber-200/50',
    buttonBg: 'bg-amber-200',
    buttonText: 'text-slate-900',
    buttonRing: 'focus-visible:ring-amber-200',
    cardAccent: 'border-t-amber-200/50',
  },
  'Data Structure and Algorithm': {
    border: 'border-emerald-300/60',
    activeBg: 'bg-emerald-300',
    glow: 'shadow-[0_0_32px_rgba(110,231,183,0.6)]',
    noteBorder: 'border-emerald-300/50',
    noteGlow: 'shadow-[0_0_28px_rgba(110,231,183,0.2)]',
    noteRing: 'focus:ring-emerald-300/50',
    buttonBg: 'bg-emerald-300',
    buttonText: 'text-slate-900',
    buttonRing: 'focus-visible:ring-emerald-300',
    cardAccent: 'border-t-emerald-300/50',
  },
}

function IconSun({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  )
}

function IconMoon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

const initialNotes = [
  {
    id: 1,
    module: 'Software Engineering',
    title: 'Clean Code Principles',
    points: [
      'Meaningful names improve readability',
      'Small, focused functions are easier to test',
      'Prefer composition over inheritance when possible',
    ],
  },
  {
    id: 2,
    module: 'Data Structure and Algorithm',
    title: 'Time Complexity Basics',
    points: [
      'Big O describes worst‑case growth',
      'Constant < log < linear < n log n < quadratic < exponential',
      'Focus on dominant term when n → ∞',
    ],
  },
]

function App() {
  const [activeModule, setActiveModule] = useState('Software Engineering')
  const [notes, setNotes] = useState(initialNotes)
  const [search, setSearch] = useState('')
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isDark, setIsDark] = useState(true)

  const filteredNotes = useMemo(() => {
    const query = search.trim().toLowerCase()
    return notes.filter((note) => {
      if (note.module !== activeModule) return false
      if (!query) return true
      const inTitle = note.title.toLowerCase().includes(query)
      const inPoints = note.points.some((p) => p.toLowerCase().includes(query))
      return inTitle || inPoints
    })
  }, [notes, activeModule, search])

  function handleAddNote(e) {
    e.preventDefault()
    const trimmedTitle = title.trim()
    const trimmedContent = content.trim()
    if (!trimmedTitle || !trimmedContent) return
    const points = trimmedContent
      .split('\n')
      .map((line) => line.replace(/^[-*]\s*/, '').trim())
      .filter(Boolean)
    if (!points.length) return
    setNotes((prev) => [
      { id: Date.now(), module: activeModule, title: trimmedTitle, points },
      ...prev,
    ])
    setTitle('')
    setContent('')
  }

  const isDarkMode = isDark
  const activeTheme = MODULE_THEME[activeModule] || MODULE_THEME['Software Engineering']

  return (
    <div
      className={`min-h-screen ${isDarkMode ? 'bg-[#0a0a0b] text-white' : 'bg-stone-100 text-stone-900'}`}
    >
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1
              className={`text-2xl font-semibold tracking-tight sm:text-3xl ${isDarkMode ? 'text-white' : 'text-stone-900'}`}
            >
              Study Notes Organizer
            </h1>
            <p
              className={`description-premium mt-3 text-[13px] italic tracking-[0.18em] ${isDarkMode ? 'text-white' : 'text-stone-600'}`}
              style={
                isDarkMode
                  ? { textShadow: '0 0 20px rgba(255,255,255,0.12)' }
                  : undefined
              }
            >
              Organize your university modules, capture key concepts, and review
              quickly.
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Dark mode"
              onClick={() => setIsDark(true)}
              className={`rounded-full p-2 transition ${isDarkMode ? 'bg-white/10 text-white ring-1 ring-white/20' : 'text-stone-400 hover:text-stone-600'}`}
            >
              <IconMoon />
            </button>
            <button
              type="button"
              aria-label="Light mode"
              onClick={() => setIsDark(false)}
              className={`rounded-full p-2 transition ${!isDarkMode ? 'bg-stone-800/80 text-amber-100 ring-1 ring-stone-600' : 'text-stone-500 hover:text-stone-300'}`}
            >
              <IconSun />
            </button>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-4 pb-4">
          <section
            className={`glass-panel rounded-3xl border-[0.5px] p-5 backdrop-blur-xl ${isDarkMode ? 'border-white/20 shadow-[0_0_40px_rgba(0,0,0,0.5)]' : 'border-stone-300/80 bg-white/60 shadow-lg'}`}
          >
            <h2
              className={`mb-3 text-[10px] font-medium uppercase tracking-[0.24em] ${isDarkMode ? 'text-white/60' : 'text-stone-500'}`}
            >
              Modules
            </h2>
            <nav className="flex flex-wrap gap-2.5">
              {MODULES.map((module) => {
                const isActive = module === activeModule
                const theme = MODULE_THEME[module] || MODULE_THEME['Software Engineering']
                return (
                  <button
                    key={module}
                    type="button"
                    onClick={() => setActiveModule(module)}
                    className={[
                      'font-modules inline-flex items-center rounded-full border-[0.5px] px-4 py-2.5 text-[11px] sm:text-xs transition transform focus:outline-none focus-visible:outline-none',
                      isActive
                        ? `${theme.activeBg} text-slate-900 ${theme.glow} border-transparent animate-pulse`
                        : isDarkMode
                          ? `bg-transparent text-white/90 ${theme.border} hover:bg-white/5 hover:text-white`
                          : `bg-transparent text-stone-600 ${theme.border} hover:bg-stone-100 hover:text-stone-900`,
                      'hover:-translate-y-[1px]',
                    ].join(' ')}
                  >
                    <span className="truncate">{module}</span>
                  </button>
                )
              })}
              <button
                type="button"
                aria-label="Add module"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition ring-1 backdrop-blur-xl ${isDarkMode ? 'bg-white/5 text-white ring-white/20 hover:bg-white/10' : 'bg-stone-200/80 text-stone-600 ring-stone-300 hover:bg-stone-300'}`}
              >
                <span className="text-lg leading-none">+</span>
              </button>
            </nav>
          </section>

          <main className="flex flex-1 flex-col gap-4">
            <section
              className={`glass-panel rounded-3xl border-[0.5px] p-4 backdrop-blur-xl sm:p-5 ${isDarkMode ? 'border-white/20 shadow-xl' : 'border-stone-300/80 bg-white/60 shadow-lg'}`}
            >
              <div className="mb-3 flex flex-col gap-3 sm:mb-4 sm:flex-row sm:items-center">
                <div className="flex-1">
                  <h2
                    className={`text-sm font-semibold sm:text-base ${isDarkMode ? 'text-white' : 'text-stone-800'}`}
                  >
                    {activeModule} Notes
                  </h2>
                  <p
                    className={`mt-1 text-xs ${isDarkMode ? 'text-white/50' : 'text-stone-500'}`}
                  >
                    Use point‑form lines for quick revision cards.
                  </p>
                </div>
                <div className="relative w-full sm:w-64">
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search notes..."
                    className={`w-full rounded-xl border-[0.5px] bg-black/30 px-8 py-2 text-xs placeholder:text-white/40 shadow-inner ${isDarkMode ? 'border-white/20 text-white focus:border-white/50 focus:ring-1 focus:ring-white/30' : 'border-stone-300 text-stone-800 focus:border-stone-500 focus:ring-1 focus:ring-stone-300'}`}
                  />
                  <span
                    className={`pointer-events-none absolute inset-y-0 left-2 flex items-center ${isDarkMode ? 'text-white/40' : 'text-stone-400'}`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.35-4.35" />
                    </svg>
                  </span>
                </div>
              </div>

              <form
                onSubmit={handleAddNote}
                className={[
                  'glass-panel mb-4 space-y-3 rounded-3xl border-[0.5px] p-4 backdrop-blur-xl sm:space-y-4 sm:p-5',
                  activeTheme.noteBorder,
                  activeTheme.noteGlow,
                  isDarkMode ? '' : 'bg-white/40',
                ].join(' ')}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <label
                    className={`text-[11px] font-medium sm:w-32 ${isDarkMode ? 'text-white/70' : 'text-stone-600'}`}
                  >
                    Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Graph Traversal Overview"
                    className={[
                      'w-full rounded-2xl border-[0.5px] px-3 py-2.5 text-xs shadow-inner focus:border-transparent focus:ring-2',
                      isDarkMode ? 'border-white/20 bg-black/40 text-white placeholder:text-white/40' : 'border-stone-300 bg-white text-stone-800 placeholder:text-stone-400',
                      activeTheme.noteRing,
                    ].join(' ')}
                  />
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <label
                    className={`text-[11px] font-medium sm:w-32 ${isDarkMode ? 'text-white/70' : 'text-stone-600'}`}
                  >
                    Points
                    <span
                      className={`mt-0.5 block text-[10px] font-normal ${isDarkMode ? 'text-white/40' : 'text-stone-400'}`}
                    >
                      One point per line
                    </span>
                  </label>
                  <textarea
                    rows={4}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder={
                      '- BFS explores level by level\n' +
                      '- DFS uses a stack (implicit or explicit)\n' +
                      '- Trees are acyclic graphs'
                    }
                    className={[
                      'w-full resize-none rounded-2xl border-[0.5px] px-3 py-2.5 text-xs shadow-inner focus:border-transparent focus:ring-2',
                      isDarkMode ? 'border-white/20 bg-black/40 text-white placeholder:text-white/40' : 'border-stone-300 bg-white text-stone-800 placeholder:text-stone-400',
                      activeTheme.noteRing,
                    ].join(' ')}
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <p
                    className={`text-[11px] ${isDarkMode ? 'text-white/50' : 'text-stone-500'}`}
                  >
                    Press <span className="font-mono">Enter</span> to save, keep
                    each idea short and sharp.
                  </p>
                  <button
                    type="submit"
                    className={[
                      'inline-flex items-center gap-2 rounded-full border-0 px-4 py-2 text-xs font-medium transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b]',
                      activeTheme.buttonBg,
                      activeTheme.buttonText,
                      activeTheme.buttonRing,
                      'hover:shadow-[0_0_28px_rgba(255,255,255,0.25)]',
                    ].join(' ')}
                  >
                    <span className="text-base leading-none">+</span>
                    Add note
                  </button>
                </div>
              </form>

              <div className="space-y-3 overflow-y-auto rounded-xl">
                {filteredNotes.length === 0 ? (
                  <div
                    className={`flex flex-col items-center justify-center rounded-xl border-[0.5px] px-4 py-10 text-center text-sm ${isDarkMode ? 'border-white/10 bg-black/30 text-white/60' : 'border-stone-200 bg-stone-50 text-stone-500'}`}
                  >
                    <p className={isDarkMode ? 'text-white/70' : 'text-stone-600'}>
                      No notes yet for {activeModule}.
                    </p>
                    <p className="mt-1 text-xs">
                      Add your first card above – think of it as a concise
                      revision sheet.
                    </p>
                  </div>
                ) : (
                  <ul className="grid gap-3 md:grid-cols-2">
                    {filteredNotes.map((note) => {
                      const cardTheme = MODULE_THEME[note.module] || MODULE_THEME['Software Engineering']
                      return (
                      <li
                        key={note.id}
                        className={[
                          'glass-panel group rounded-3xl border-[0.5px] border-t-[0.5px] p-3 text-left shadow-lg backdrop-blur-xl transition hover:translate-y-[1px]',
                          isDarkMode ? 'border-white/15 bg-black/20' : 'border-stone-200 bg-white/80',
                          cardTheme.cardAccent,
                        ].join(' ')}
                      >
                        <div className="mb-2 flex items-start justify-between gap-2">
                          <h3
                            className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-stone-800'}`}
                          >
                            {note.title}
                          </h3>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.18em] ring-1 ${isDarkMode ? 'bg-white/10 text-white/70 ring-white/20' : 'bg-stone-200 text-stone-500 ring-stone-200'}`}
                          >
                            {note.module}
                          </span>
                        </div>
                        <ul className="space-y-1.5 text-xs">
                          {note.points.map((point, idx) => (
                            <li key={idx} className="flex gap-2">
                              <span
                                className={`mt-[4px] h-1.5 w-1.5 shrink-0 rounded-full ${isDarkMode ? 'bg-white/50' : 'bg-stone-400'}`}
                              />
                              <span
                                className={`leading-relaxed ${isDarkMode ? 'text-white/80' : 'text-stone-600'}`}
                              >
                                {point}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            </section>

            <footer
              className={`mt-auto flex flex-col items-center justify-between gap-3 text-[11px] sm:flex-row ${isDarkMode ? 'text-white/40' : 'text-stone-500'}`}
            >
              <p>
                Built with <span className={isDarkMode ? 'text-white/60' : 'text-stone-600'}>React</span> &{' '}
                <span className={isDarkMode ? 'text-white/60' : 'text-stone-600'}>Tailwind CSS</span>.
              </p>
              <p>Tip: Keep notes short, focused and review them after each lecture.</p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
