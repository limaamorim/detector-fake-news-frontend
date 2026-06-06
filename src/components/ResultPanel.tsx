import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import type { AnalysisResponse } from '../types'
import { ScoreCard } from './ScoreCard'
import { SummaryCard } from './SummaryCard'
import { SourceCard } from './SourceCard'
import { IndicatorsCard } from './IndicatorsCard'
import { PositivePoints, AttentionPoints, InconsistenciesCard } from './PointsCards'

interface ResultPanelProps {
  result: AnalysisResponse
  onReset: () => void
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export function ResultPanel({ result, onReset }: ResultPanelProps) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-4"
    >
      {/* Header row */}
      <motion.div variants={item} className="flex items-center justify-between">
        <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">
          Resultado da análise · {result.tipo === 'url' ? 'URL' : 'Imagem'}
        </p>
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Nova análise</span>
        </button>
      </motion.div>

      {/* Score — always first and most prominent */}
      <motion.div variants={item}>
        <ScoreCard score={result.score} classificacao={result.classificacao} />
      </motion.div>

      {/* Summary */}
      <motion.div variants={item}>
        <SummaryCard titulo={result.titulo} resumo={result.resumo} tipo={result.tipo} />
      </motion.div>

      {/* Source — only for URL or when provided */}
      {result.fonte && (
        <motion.div variants={item}>
          <SourceCard nome={result.fonte.nome} credibilidade={result.fonte.credibilidade} />
        </motion.div>
      )}

      {/* Indicators */}
      <motion.div variants={item}>
        <IndicatorsCard indicadores={result.indicadores} />
      </motion.div>

      {/* Positive points */}
      {result.pontos_positivos.length > 0 && (
        <motion.div variants={item}>
          <PositivePoints items={result.pontos_positivos} />
        </motion.div>
      )}

      {/* Attention points */}
      {result.pontos_atencao.length > 0 && (
        <motion.div variants={item}>
          <AttentionPoints items={result.pontos_atencao} />
        </motion.div>
      )}

      {/* Inconsistencies */}
      <motion.div variants={item}>
        <InconsistenciesCard items={result.possiveis_inconsistencias} />
      </motion.div>
    </motion.div>
  )
}
