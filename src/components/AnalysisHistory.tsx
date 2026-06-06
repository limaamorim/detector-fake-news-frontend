import { Clock, Link2, ImageIcon, Trash2, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { HistoryEntry, AnalysisResponse } from '../types'
import { getScoreColor } from '../types'

interface AnalysisHistoryProps {
  history: HistoryEntry[]
  onClear: () => void
  onRestore: (result: AnalysisResponse, tipo: 'url' | 'image') => void
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
}

export function AnalysisHistory({ history, onClear, onRestore }: AnalysisHistoryProps) {
  if (!history.length) return null

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <Clock className="w-4 h-4" />
          <span className="text-xs font-medium uppercase tracking-wider">Histórico Recente</span>
        </div>
        <button
          onClick={onClear}
          className="flex items-center gap-1 text-xs text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
        >
          <Trash2 className="w-3 h-3" />
          <span>Limpar</span>
        </button>
      </div>

      <div className="space-y-2">
        <AnimatePresence>
          {history.map((entry) => (
            <motion.button
              key={entry.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onClick={() => onRestore(entry.result, entry.tipo)}
              className="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors text-left group"
            >
              <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                {entry.tipo === 'url'
                  ? <Link2 className="w-3.5 h-3.5 text-slate-400" />
                  : <ImageIcon className="w-3.5 h-3.5 text-slate-400" />
                }
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate">
                  {entry.titulo ?? (entry.tipo === 'image' ? 'Análise de imagem' : 'Análise de URL')}
                </p>
                <p className="text-[11px] text-slate-400 font-mono">{formatDate(entry.date)}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span
                  className="text-sm font-display font-bold tabular-nums"
                  style={{ color: getScoreColor(entry.score) }}
                >
                  {entry.score}
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 group-hover:text-slate-500 transition-colors" />
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
