import { BarChart2 } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Indicadores } from '../types'

interface IndicatorBarProps {
  label: string
  description: string
  value: number
  inverted?: boolean // sensacionalismo: menos = melhor
  delay?: number
}

function IndicatorBar({ label, description, value, inverted = false, delay = 0 }: IndicatorBarProps) {
  const displayValue = inverted ? 100 - value : value
  const barColor =
    displayValue >= 70 ? '#10B981' : displayValue >= 40 ? '#F59E0B' : '#EF4444'

  const specialZeroMsg =
    inverted && value === 0
      ? 'Nenhum sensacionalismo relevante identificado.'
      : null

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</p>
          <p className="text-xs text-slate-400 dark:text-slate-500">{description}</p>
        </div>
        <span className="text-sm font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
          {inverted ? value : value}%
        </span>
      </div>

      {specialZeroMsg ? (
        <p className="text-xs text-emerald-600 dark:text-emerald-400 italic">{specialZeroMsg}</p>
      ) : (
        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: barColor }}
            initial={{ width: 0 }}
            animate={{ width: `${value}%` }}
            transition={{ duration: 0.9, ease: 'easeOut', delay }}
          />
        </div>
      )}
    </div>
  )
}

interface IndicatorsCardProps {
  indicadores: Indicadores
}

export function IndicatorsCard({ indicadores }: IndicatorsCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-5">
      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
        <BarChart2 className="w-4 h-4" />
        <span className="text-xs font-medium uppercase tracking-wider">Indicadores</span>
      </div>

      <IndicatorBar
        label="Evidências"
        description="Informações sustentadas pelo conteúdo."
        value={indicadores.evidencias}
        delay={0.1}
      />
      <IndicatorBar
        label="Referências"
        description="Links ou fontes externas encontradas."
        value={indicadores.referencias}
        delay={0.2}
      />
      <IndicatorBar
        label="Sensacionalismo"
        description="Uso de linguagem exagerada ou alarmista. Quanto menor, melhor."
        value={indicadores.sensacionalismo}
        inverted
        delay={0.3}
      />
    </div>
  )
}
