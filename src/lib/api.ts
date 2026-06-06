import axios, { AxiosError } from 'axios'
import type { AnalysisResponse, HealthResponse } from '../types'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 120_000, // 2 min — OCR + IA pode demorar
})

// ── Análise de URL ─────────────────────────────────────────────────────────

export async function analyzeUrl(url: string): Promise<AnalysisResponse> {
  const { data } = await api.post<AnalysisResponse>('/api/analyze/url', { url })
  return data
}

// ── Análise de Imagem ──────────────────────────────────────────────────────

export async function analyzeImage(file: File): Promise<AnalysisResponse> {
  const form = new FormData()
  form.append('file', file)
  const { data } = await api.post<AnalysisResponse>('/api/analyze/image', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

// ── Health check ───────────────────────────────────────────────────────────

export async function checkHealth(): Promise<HealthResponse> {
  const { data } = await api.get<HealthResponse>('/api/health')
  return data
}

// ── Tratamento de erros amigável ───────────────────────────────────────────

export function getApiErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    if (!error.response) return 'Não foi possível conectar ao servidor. Verifique se a API está rodando.'
    const status = error.response.status
    const detail = error.response.data?.detail
    if (status === 400) return detail ?? 'Não foi possível analisar o conteúdo enviado.'
    if (status === 413) return 'Arquivo muito grande. O limite é 10MB.'
    if (status === 415) return 'Formato de arquivo não suportado. Use JPG, PNG ou WEBP.'
    if (status === 422) return detail ?? 'Formato inválido ou conteúdo insuficiente para análise.'
    if (status === 502) return 'Não foi possível acessar a URL. Verifique se ela está disponível.'
    if (status >= 500) return 'Erro interno do servidor. Tente novamente em alguns instantes.'
    if (error.code === 'ECONNABORTED') return 'A análise demorou mais que o esperado. Tente novamente.'
  }
  return 'Ocorreu um erro inesperado. Tente novamente.'
}
