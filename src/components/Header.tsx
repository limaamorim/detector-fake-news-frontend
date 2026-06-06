import { Shield } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  apiOnline: boolean | null
}

export function Header({ theme, onToggleTheme, apiOnline }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 dark:border-slate-800/60 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-brand-blue flex items-center justify-center shadow-sm">
            <Shield className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display font-700 text-[15px] tracking-tight text-slate-900 dark:text-white">
            FakeCheck <span className="text-brand-blue">AI</span>
          </span>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* API status indicator */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                apiOnline === null
                  ? 'bg-slate-400 animate-pulse'
                  : apiOnline
                  ? 'bg-emerald-500'
                  : 'bg-red-500'
              }`}
            />
            <span className="font-mono">
              {apiOnline === null ? 'verificando...' : apiOnline ? 'API online' : 'API offline'}
            </span>
          </div>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  )
}
