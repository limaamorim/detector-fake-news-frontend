import { useState, FormEvent } from 'react'
import { Link2, ArrowRight, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'

interface UrlFormProps {
  onSubmit: (url: string) => void
  isLoading: boolean
}

export function UrlForm({ onSubmit, isLoading }: UrlFormProps) {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = url.trim()
    if (!trimmed) {
      setError('Por favor, insira uma URL.')
      return
    }
    if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
      setError('A URL deve começar com http:// ou https://')
      return
    }
    setError('')
    onSubmit(trimmed)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className={`relative flex items-center rounded-xl border-2 transition-colors bg-white dark:bg-slate-900 ${
          error
            ? 'border-red-400 dark:border-red-500'
            : 'border-slate-200 dark:border-slate-700 focus-within:border-brand-blue dark:focus-within:border-brand-blue'
        }`}>
          <Link2 className="absolute left-4 w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="url"
            value={url}
            onChange={(e) => { setUrl(e.target.value); setError('') }}
            placeholder="Cole uma URL para análise (https://...)"
            disabled={isLoading}
            className="flex-1 pl-11 pr-4 py-4 bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none disabled:opacity-50 font-sans"
          />
        </div>

        {error && (
          <div className="flex items-center gap-2 text-sm text-red-500 dark:text-red-400">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading || !url.trim()}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-brand-blue hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
        >
          <span>Analisar URL</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </motion.div>
  )
}
