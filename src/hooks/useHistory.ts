import { useState, useCallback } from 'react'
import type { HistoryEntry, AnalysisResponse, AnalysisMode } from '../types'

const STORAGE_KEY = 'fakecheck_history'
const MAX_ENTRIES = 10

function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as HistoryEntry[]) : []
  } catch {
    return []
  }
}

function saveHistory(entries: HistoryEntry[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory)

  const addEntry = useCallback((result: AnalysisResponse, tipo: AnalysisMode) => {
    const entry: HistoryEntry = {
      id: crypto.randomUUID(),
      tipo,
      titulo: result.titulo,
      score: result.score,
      classificacao: result.classificacao,
      date: new Date().toISOString(),
      result,
    }

    setHistory((prev) => {
      const next = [entry, ...prev].slice(0, MAX_ENTRIES)
      saveHistory(next)
      return next
    })
  }, [])

  const clearHistory = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setHistory([])
  }, [])

  return { history, addEntry, clearHistory }
}
