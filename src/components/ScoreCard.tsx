import { motion } from 'framer-motion'
import { getScoreColor, getScoreExplanation } from '../types'

interface ScoreCardProps {
  score: number
  classificacao: string
}

export function ScoreCard({ score, classificacao }: ScoreCardProps) {
  const color = getScoreColor(score)
  const explanation = getScoreExplanation(score)

  // SVG ring parameters
  const size = 160
  const strokeWidth = 10
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col items-center gap-4 shadow-sm">
      {/* Ring gauge */}
      <div className="relative">
        <svg width={size} height={size} className="-rotate-90">
          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-slate-100 dark:text-slate-800"
          />
          {/* Progress */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-4xl font-display font-bold tabular-nums"
            style={{ color }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            {score}
          </motion.span>
          <span className="text-xs text-slate-400 font-mono mt-0.5">/ 100</span>
        </div>
      </div>

      {/* Labels */}
      <div className="text-center space-y-1">
        <p className="font-display font-semibold text-base text-slate-900 dark:text-white">
          {classificacao}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-[240px] leading-relaxed">
          {explanation}
        </p>
      </div>

      {/* Color bar legend */}
      <div className="w-full flex rounded-full overflow-hidden h-1.5 gap-0.5">
        {[
          { threshold: 40, label: 'Desinformação', color: '#EF4444' },
          { threshold: 20, label: 'Duvidoso', color: '#F97316' },
          { threshold: 20, label: 'Moderado', color: '#F59E0B' },
          { threshold: 20, label: 'Confiável', color: '#10B981' },
        ].map((s) => (
          <div
            key={s.label}
            className="h-full rounded-full"
            style={{ flex: s.threshold, backgroundColor: s.color, opacity: 0.4 }}
          />
        ))}
        {/* Active marker */}
      </div>

      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
        Confiabilidade da Informação
      </p>
    </div>
  )
}
