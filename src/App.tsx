import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Link2, ImageIcon, WifiOff } from 'lucide-react'

import { useTheme } from './hooks/useTheme'
import { useHistory } from './hooks/useHistory'
import { analyzeUrl, analyzeImage, checkHealth, getApiErrorMessage } from './lib/api'
import type { AnalysisResponse, AnalysisMode } from './types'

import { Header } from './components/Header'
import { UrlForm } from './components/UrlForm'
import { ImageForm } from './components/ImageForm'
import { LoadingScreen } from './components/LoadingScreen'
import { ResultPanel } from './components/ResultPanel'
import { AnalysisHistory } from './components/AnalysisHistory'
import { ErrorBanner } from './components/ErrorBanner'
import { Footer } from './components/Footer'

export default function App() {
  const { theme, toggle } = useTheme()
  const { history, addEntry, clearHistory } = useHistory()

  const [mode, setMode] = useState<AnalysisMode>('url')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<AnalysisResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Health check on mount
  const { data: healthData } = useQuery({
    queryKey: ['health'],
    queryFn: checkHealth,
    retry: 2,
    refetchInterval: 30_000,
  })
  const apiOnline = healthData ? healthData.status === 'online' : null

  const handleReset = useCallback(() => {
    setResult(null)
    setError(null)
  }, [])

  async function handleUrlSubmit(url: string) {
    setIsLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await analyzeUrl(url)
      setResult(res)
      addEntry(res, 'url')
    } catch (e) {
      setError(getApiErrorMessage(e))
    } finally {
      setIsLoading(false)
    }
  }

  async function handleImageSubmit(file: File) {
    setIsLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await analyzeImage(file)
      setResult(res)
      addEntry(res, 'image')
    } catch (e) {
      setError(getApiErrorMessage(e))
    } finally {
      setIsLoading(false)
    }
  }

  function handleRestoreHistory(res: AnalysisResponse, tipo: AnalysisMode) {
    setMode(tipo)
    setResult(res)
    setError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors font-sans">
      <Header theme={theme} onToggleTheme={toggle} apiOnline={apiOnline} />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-8">

        {/* API offline warning */}
        {apiOnline === false && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 p-4 rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/30 text-sm text-amber-700 dark:text-amber-300"
          >
            <WifiOff className="w-4 h-4 shrink-0" />
            <span>Servidor indisponível no momento. Verifique se a API está rodando em <code className="font-mono text-xs">{import.meta.env.VITE_API_URL ?? 'http://localhost:8000'}</code></span>
          </motion.div>
        )}

        {/* Hero */}
        {!result && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-2 pt-4"
          >
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              FakeCheck <span className="text-brand-blue">AI</span>
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              Analise URLs e imagens utilizando Inteligência Artificial para obter um nível estimado de confiabilidade.
            </p>
          </motion.div>
        )}

        {/* Mode selector */}
        {!result && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1 shadow-sm"
          >
            {(['url', 'image'] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(null) }}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  mode === m
                    ? 'bg-brand-blue text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                {m === 'url' ? <Link2 className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
                {m === 'url' ? 'URL' : 'Imagem'}
              </button>
            ))}
          </motion.div>
        )}

        {/* Form area */}
        <AnimatePresence mode="wait">
          {!result && !isLoading && (
            <motion.div key={mode} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {mode === 'url'
                ? <UrlForm onSubmit={handleUrlSubmit} isLoading={isLoading} />
                : <ImageForm onSubmit={handleImageSubmit} isLoading={isLoading} />
              }
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <ErrorBanner message={error} onDismiss={() => setError(null)} />
          )}
        </AnimatePresence>

        {/* Loading */}
        <AnimatePresence>
          {isLoading && <LoadingScreen />}
        </AnimatePresence>

        {/* Result */}
        <AnimatePresence>
          {result && !isLoading && (
            <ResultPanel result={result} onReset={handleReset} />
          )}
        </AnimatePresence>

        {/* History */}
        {!isLoading && (
          <AnalysisHistory
            history={history}
            onClear={clearHistory}
            onRestore={handleRestoreHistory}
          />
        )}
      </main>

      <Footer />
    </div>
  )
}
