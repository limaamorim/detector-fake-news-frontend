import { Globe } from 'lucide-react'
import { getSourceBadge } from '../types'

interface SourceCardProps {
  nome: string
  credibilidade: number
}

export function SourceCard({ nome, credibilidade }: SourceCardProps) {
  const badge = getSourceBadge(credibilidade)

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-4">
        <Globe className="w-4 h-4" />
        <span className="text-xs font-medium uppercase tracking-wider">Fonte Identificada</span>
      </div>

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <p className="font-mono text-sm font-medium text-slate-900 dark:text-white">{nome}</p>
          <p className="text-xs text-slate-400 mt-0.5">Domínio da fonte analisada</p>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${badge.color}`}>
            {badge.label}
          </span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${credibilidade}%`,
                  backgroundColor:
                    credibilidade >= 70 ? '#10B981' : credibilidade >= 50 ? '#F59E0B' : '#EF4444',
                }}
              />
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 w-8 text-right">
              {credibilidade}%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
