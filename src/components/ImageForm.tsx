import { useState, useRef, DragEvent, ChangeEvent } from 'react'
import { ImageIcon, Upload, X, ArrowRight, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'

interface ImageFormProps {
  onSubmit: (file: File) => void
  isLoading: boolean
}

const ACCEPTED = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
const MAX_SIZE = 10 * 1024 * 1024 // 10MB

export function ImageForm({ onSubmit, isLoading }: ImageFormProps) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFile(f: File) {
    setError('')
    if (!ACCEPTED.includes(f.type)) {
      setError('Formato não suportado. Use JPG, PNG ou WEBP.')
      return
    }
    if (f.size > MAX_SIZE) {
      setError('Arquivo muito grande. Máximo 10MB.')
      return
    }
    setFile(f)
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target?.result as string)
    reader.readAsDataURL(f)
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault()
    setDragging(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) handleFile(dropped)
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0]
    if (selected) handleFile(selected)
  }

  function handleRemove() {
    setFile(null)
    setPreview(null)
    setError('')
    if (inputRef.current) inputRef.current.value = ''
  }

  function handleSubmit() {
    if (file) onSubmit(file)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-3"
    >
      {!preview ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`relative flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed cursor-pointer transition-all py-12 px-6
            ${dragging
              ? 'border-brand-blue bg-blue-50 dark:bg-blue-950/30'
              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50'
            }`}
        >
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${dragging ? 'bg-blue-100 dark:bg-blue-900' : 'bg-slate-100 dark:bg-slate-800'}`}>
            <Upload className={`w-5 h-5 ${dragging ? 'text-brand-blue' : 'text-slate-400'}`} />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Arraste uma imagem ou clique para selecionar
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              JPG, JPEG, PNG, WEBP — até 10MB
            </p>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            onChange={handleChange}
            className="hidden"
          />
        </div>
      ) : (
        <div className="relative rounded-xl border-2 border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-50 dark:bg-slate-900">
          <img
            src={preview}
            alt="Preview"
            className="w-full max-h-64 object-contain"
          />
          <div className="absolute top-2 right-2">
            <button
              onClick={handleRemove}
              className="w-7 h-7 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white transition-colors"
              aria-label="Remover imagem"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-700 flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-xs text-slate-500 dark:text-slate-400 truncate font-mono">{file?.name}</span>
          </div>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 text-sm text-red-500 dark:text-red-400">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={isLoading || !file}
        className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-brand-blue hover:bg-blue-700 active:bg-blue-800 text-white text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
      >
        <span>Analisar Imagem</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  )
}
