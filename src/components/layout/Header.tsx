
import { Search, LayoutGrid, CalendarDays, Plus } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export type HeaderProps = {
  darkMode: boolean
  onToggleTheme: () => void
  searchTerm: string
  onSearchChange: (value: string) => void
  onAddTask: () => void
  activeView: 'board' | 'calendar'
  onViewChange: (view: 'board' | 'calendar') => void
}

function Header({
  darkMode,
  onToggleTheme,
  searchTerm,
  onSearchChange,
  onAddTask,
  activeView,
  onViewChange,
}: HeaderProps) {
  return (
    <header className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5">

      <div className="flex flex-wrap items-center justify-between gap-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div>
            <h1 className="text-2xl font-bold">
              <span className="text-[#3988f7]">2</span>
              <span className="text-[#f5ad35]">s</span>
              <span className="text-[#2dbd88]">yva</span>
            </h1>
          </div>

          <span className="text-sm text-[var(--text-muted)]">
            Kanban Flow
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-1 rounded-full bg-[var(--surface-hover)] p-1">

          <button
            onClick={() => onViewChange('board')}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm ${
              activeView === 'board'
                ? 'bg-[var(--background)] text-[var(--text)]'
                : 'text-[var(--text-muted)]'
            }`}
          >
            <LayoutGrid size={17} />
            Tableau Kanban
          </button>

          <button
            onClick={() => onViewChange('calendar')}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm ${
              activeView === 'calendar'
                ? 'bg-[var(--background)] text-[var(--text)]'
                : 'text-[var(--text-muted)]'
            }`}
          >
            <CalendarDays size={17} />
            Vue Calendrier Dynamique
          </button>

        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">

          <div className="flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-2">
            <Search size={18} className="text-[var(--text-muted)]" />

            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              className="w-32 bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--text-muted)] sm:w-40"
            />
          </div>

          <ThemeToggle
            darkMode={darkMode}
            onToggle={onToggleTheme}
          />

          <button
            onClick={onAddTask}
            className="flex items-center gap-2 rounded-full bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
          >
            <Plus size={18} />
            Nouvelle Tâche
          </button>

        </div>
      </div>

    </header>
  )
}

export default Header
