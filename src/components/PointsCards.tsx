import { CheckCircle2, AlertTriangle, ShieldAlert } from 'lucide-react'
import { motion } from 'framer-motion'

interface ListCardProps {
  items: string[]
}

// ── Pontos Positivos ────────────────────────────────────────────────────────

export function PositivePoints({ items }: ListCardProps) {
  if (!items.length) return null
  return (
    <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 p-5 shadow-sm space-y-3">
      <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
        <CheckCircle2 className="w-4 h-4" />
        <span className="text-xs font-medium uppercase tracking-wider">Aspectos Positivos</span>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            className="flex items-start gap-2.5"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 mt-0.5 shrink-0" />
            <span className="text-sm text-emerald-800 dark:text-emerald-200 leading-relaxed">{item}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

// ── Pontos de Atenção ───────────────────────────────────────────────────────

export function AttentionPoints({ items }: ListCardProps) {
  if (!items.length) return null
  return (
    <div className="rounded-2xl border border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/30 p-5 shadow-sm space-y-3">
      <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
        <AlertTriangle className="w-4 h-4" />
        <span className="text-xs font-medium uppercase tracking-wider">Pontos de Atenção</span>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            className="flex items-start gap-2.5"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 mt-0.5 shrink-0" />
            <span className="text-sm text-amber-800 dark:text-amber-200 leading-relaxed">{item}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

// ── Possíveis Inconsistências ───────────────────────────────────────────────

export function InconsistenciesCard({ items }: ListCardProps) {
  const isClean =
    !items.length ||
    (items.length === 1 &&
      items[0].toLowerCase().includes('nenhuma inconsistência'))

  if (isClean) {
    return (
      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 p-5 shadow-sm">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-0.5">
              Possíveis Inconsistências
            </p>
            <p className="text-sm text-emerald-800 dark:text-emerald-200">
              Nenhuma inconsistência relevante foi encontrada.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30 p-5 shadow-sm space-y-3">
      <div className="flex items-center gap-2 text-red-700 dark:text-red-400">
        <ShieldAlert className="w-4 h-4" />
        <span className="text-xs font-medium uppercase tracking-wider">Possíveis Inconsistências</span>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            className="flex items-start gap-2.5"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-red-500 dark:text-red-400 mt-0.5 shrink-0" />
            <span className="text-sm text-red-800 dark:text-red-200 leading-relaxed">{item}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}
