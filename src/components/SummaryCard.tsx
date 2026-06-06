import { FileText } from 'lucide-react'

interface SummaryCardProps {
  titulo: string | null
  resumo: string
  tipo: string
}

export function SummaryCard({ titulo, resumo, tipo }: SummaryCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-3">
      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
        <FileText className="w-4 h-4" />
        <span className="text-xs font-medium uppercase tracking-wider">Resumo da Análise</span>
      </div>

      {titulo && (
        <h2 className="font-display font-semibold text-base text-slate-900 dark:text-white leading-snug">
          {tipo === 'image' ? '📷 Texto extraído da imagem' : titulo}
        </h2>
      )}

      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        {resumo}
      </p>
    </div>
  )
}
