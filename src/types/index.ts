// Tipos exatos espelhando o contrato da API

export interface FonteInfo {
  nome: string
  credibilidade: number
}

export interface Indicadores {
  evidencias: number
  referencias: number
  sensacionalismo: number
}

export interface AnalysisResponse {
  score: number
  classificacao: string
  tipo: string
  titulo: string | null
  resumo: string
  fonte: FonteInfo | null
  indicadores: Indicadores
  pontos_positivos: string[]
  pontos_atencao: string[]
  possiveis_inconsistencias: string[]
}

export interface HealthResponse {
  status: string
}

export type AnalysisMode = 'url' | 'image'

// Histórico salvo no localStorage
export interface HistoryEntry {
  id: string
  tipo: AnalysisMode
  titulo: string | null
  score: number
  classificacao: string
  date: string
  result: AnalysisResponse
}

export type ScoreLevel = 'high' | 'moderate' | 'doubtful' | 'disinformation'

export function getScoreLevel(score: number): ScoreLevel {
  if (score >= 80) return 'high'
  if (score >= 60) return 'moderate'
  if (score >= 40) return 'doubtful'
  return 'disinformation'
}

export function getScoreColor(score: number): string {
  if (score >= 80) return '#10B981'
  if (score >= 60) return '#F59E0B'
  if (score >= 40) return '#F97316'
  return '#EF4444'
}

export function getScoreExplanation(score: number): string {
  if (score >= 80) return 'O conteúdo apresenta diversos elementos que aumentam sua credibilidade.'
  if (score >= 60) return 'Foram encontrados sinais positivos, mas alguns critérios importantes não puderam ser confirmados.'
  if (score >= 40) return 'O conteúdo apresenta poucas evidências verificáveis e requer atenção antes de ser compartilhado.'
  return 'Foram identificados vários fatores que reduzem significativamente a confiabilidade do conteúdo.'
}

export function getSourceBadge(credibilidade: number): { label: string; color: string } {
  if (credibilidade >= 90) return { label: 'Fonte Muito Confiável', color: 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950' }
  if (credibilidade >= 70) return { label: 'Fonte Confiável', color: 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950' }
  if (credibilidade >= 50) return { label: 'Fonte Moderada', color: 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950' }
  return { label: 'Fonte Pouco Confiável', color: 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-950' }
}
